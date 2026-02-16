import { useMutation, useQueryClient } from '@tanstack/react-query';
import { userService, type CreateUserPayload } from '../services/user.service';
import { usersQueryKey } from './useUsers';

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateUserPayload) => userService.createUser(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: usersQueryKey });
    },
  });
}
