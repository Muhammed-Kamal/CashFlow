/**
 * useFormSchema Hook
 * Integrates react-hook-form with Zod validation.
 * 
 * Usage:
 *   import { useFormSchema } from '../hooks/useFormSchema';
 *   import { productSchema } from '../utils/validation';
 * 
 *   const { register, handleSubmit, errors, reset } = useFormSchema(productSchema, {
 *       name: '',
 *       price: 0,
 *   });
 * 
 *   <form onSubmit={handleSubmit(onSubmit)}>
 *       <input {...register('name')} />
 *       {errors.name && <span>{errors.name.message}</span>}
 *   </form>
 */

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

export const useFormSchema = (schema, defaultValues = {}) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isDirty, isValid },
        reset,
        setValue,
        watch,
        control,
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues,
        mode: 'onBlur',
    });

    return {
        register,
        handleSubmit,
        errors,
        isSubmitting,
        isDirty,
        isValid,
        reset,
        setValue,
        watch,
        control,
    };
};
