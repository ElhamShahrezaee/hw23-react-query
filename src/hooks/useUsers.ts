import { useQuery } from '@tanstack/react-query';
import { userService } from '../services/user.service';

export const usersQueryKey = ['users'] as const;

export function useUsers() {
  return useQuery({
    queryKey: usersQueryKey,
    queryFn: () => userService.getUsers(),
  });
}
