import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api/auth.api';

export const useRequestOtp = () => useMutation({ mutationFn: authApi.requestOtp });

export const useVerifyOtp = () => useMutation({ mutationFn: authApi.verifyOtp });
