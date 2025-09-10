import type { Moment } from 'moment';

declare global {
  type DateTime = Moment;

  type DateTimeProp = Moment | Date | string;

  type Nullable<T> = T | null;

  type URI = string;

  type Guid = string;

  interface Data<T> {
    data: T;
    original: T;
  }

  interface FilteredData<T> {
    filtered: T[];
    original: T[];
  }

  interface ValueName extends StringKeyDictionary {
    custom1?: string;
    custom2?: string;
    custom3?: string;
    custom4?: string;
    display?: string;
    name: string;
    value: string;
  }

  type Dictionary<T> = {
    [key: string]: T;
  };

  type KeyDictionary = {
    [key: string]: any;
  };

  type StringKeyDictionary = {
    [key: string]: string | undefined;
  };
}
