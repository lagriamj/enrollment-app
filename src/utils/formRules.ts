import type { Rule } from 'antd/es/form';

export const emailRule: Rule[] = [
  { required: true, message: 'Email is required' },
  { type: 'email', message: 'Enter a valid email' },
];
    
export const passwordRule: Rule[] = [
  { required: true, message: 'Password is required' },
  { min: 6, message: 'Password must be at least 6 characters' },
];

export const requiredRule: Rule[] = [
  { required: true, message: 'This field is required' },
];
