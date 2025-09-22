import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const todoApi = createApi({
    reducerPath: 'todoApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:3001/api',
        // For demo purposes, we'll use JSONPlaceholder API
        // In a real app, you'd use your own backend
    }),
    tagTypes: ['Todo'],
    endpoints: (builder) => ({
        getTodos: builder.query({
            query: () => 'todos',
            providesTags: (result) => result.data.map(({ id }) => ({ type: 'Todo', id })),
        }),
        getTodoById: builder.query({
            query: (id) => `todos/${id}`,
            providesTags: (result, error, id) => [{ type: 'Todo', id }],
        }),
        addTodo: builder.mutation({
            query: (todo) => ({
                url: 'todos',
                method: 'POST',
                body: {
                    title: todo.title,
                    completed: todo.completed || false,
                    userId: 5, // Default user ID for demo
                },
            }),
            invalidatesTags: ['Todo'],
        }),
        updateTodo: builder.mutation({
            query: ({ id, ...patch }) => ({
                url: `todos/${id}`,
                method: 'PATCH',
                body: patch,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'Todo', id }],
            async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
                // Optimistically update the todo in the cache
                const patchResult = dispatch(
                    todoApi.util.updateQueryData('getTodos', undefined, draft => {
                        const todo = draft.data.find(t => t.id === id)
                        if (todo) {
                            Object.assign(todo, patch)
                        }
                    })
                )
                try {
                    await queryFulfilled
                } catch {
                    patchResult.undo()
                }
            },
        }),
        deleteTodo: builder.mutation({
            query: (id) => ({
                url: `todos/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: (result, error, id) => [{ type: 'Todo', id }],
        }),
    }),
})

// Export hooks for usage in functional components
export const {
    useGetTodosQuery,
    useGetTodoByIdQuery,
    useAddTodoMutation,
    useUpdateTodoMutation,
    useDeleteTodoMutation,
} = todoApi
