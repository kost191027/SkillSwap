import React, { useState } from 'react';
import { LoginPageView } from './login/LoginPageView';

const LoginPage = () => {
  const [formData, setFormData] = useState<{ email?: string; password?: string }>({
    email: '',
    password: '',
  });

  return (
    <LoginPageView
      formData={formData}
      errors={{}}
      onChange={setFormData}
      onSubmit={() => {}}
      onRegisterClick={() => {}}
      onLogoClick={() => {}}
      onClose={() => {}}
    />
  );
};

export default LoginPage;
