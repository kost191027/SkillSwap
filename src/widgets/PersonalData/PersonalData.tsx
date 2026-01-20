import React from 'react';

import { TextArea } from '../../shared/ui/textarea';
import { TextInput } from '../../shared/ui/textinput';
import { Datepicker } from '../../shared/ui/datepicker';
import { Dropdown, type DropdownOption } from '../../shared/ui/dropdown';
import { Button } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icons';
import styles from './PersonalData.module.scss';

export interface PersonalDataProps {
  emailValue: string;
  emailOnChange: (value: string) => void;
  nameValue: string;
  nameOnChange: (value: string) => void;
  dateValue: Date | null;
  dateOnChange: (date: Date | null) => void;
  genderValue: string;
  genderOnChange: (value: string) => void;
  cityValue: string;
  cityOnChange: (value: string) => void;
  aboutValue: string;
  aboutOnChange: (value: string) => void;
  foto: string;
}

const PersonalData: React.FC<PersonalDataProps> = ({
  emailValue,
  emailOnChange,
  nameValue,
  nameOnChange,
  dateValue,
  dateOnChange,
  genderValue,
  genderOnChange,
  cityValue,
  cityOnChange,
  aboutValue,
  aboutOnChange,
  foto,
}) => {
  const gender: DropdownOption[] = [
    { value: 'male', label: 'мужской' },
    { value: 'female', label: 'женский' },
  ];
  const cities: DropdownOption[] = [
    { value: 'spb', label: 'Санкт-Петербург' },
    { value: 'samara', label: 'Самара' },
    { value: 'sar', label: 'Саратов' },
    { value: 'msk', label: 'Москва' },
    { value: 'ekb', label: 'Екатеринбург' },
    { value: 'novosib', label: 'Новосибирск' },
    { value: 'kazan', label: 'Казань' },
    { value: 'nsk', label: 'Нижний Новгород' },
  ];
  return (
    <div className={styles.personalDataContainer}>
      <section className={styles.info}>
        <TextInput label='Почта' value={emailValue} onChange={emailOnChange} />
        <TextInput label='Имя' value={nameValue} onChange={nameOnChange} />
        <div className={styles.date_wg}>
          <Datepicker label='День рождения' value={dateValue} onChange={dateOnChange} />
          <Dropdown
            label='Пол'
            className={styles.dropdown}
            options={gender}
            value={genderValue}
            onChange={genderOnChange}
          />
        </div>
        <Dropdown
          label='Город'
          className={styles.dropdown}
          options={cities}
          value={cityValue}
          onChange={cityOnChange}
        />
        <TextArea label='О себе' value={aboutValue} onChange={aboutOnChange} />
      </section>
      <section className={styles.personalFoto}>
        <div className={styles.foto}>
          <img src={foto} alt='Фотография пользователя' className={styles.fotoView} />
        </div>
        <div className={styles.icon}>
          <Icon name='galleryEdit' />
        </div>
      </section>
      <section className={styles.saveButton}>
        <Button variant='primary' className={styles.button} size='full' children='Сохранить' />
      </section>
    </div>
  );
};

export default PersonalData;
