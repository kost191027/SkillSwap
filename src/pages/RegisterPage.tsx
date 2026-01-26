import { useState, type SetStateAction } from 'react';
import { RegisterStepOne } from './register/RegisterStepOne';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (data: SetStateAction<{ email: string; password: string; }>) => {
    setFormData({ ...formData, ...data });
    // Валидация
  };

  const handleNext = () => {
    // Переход к следующему шагу или отправка
  };

  return (
    <RegisterStepOne
      formData={formData}
      errors={errors}
      onChange={handleChange}
      onNext={handleNext}
      onLogoClick={() => window.location.href = '/'}
      onClose={() => window.history.back()}
    />
  );
};

export default RegisterPage;