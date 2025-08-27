//Son intervalos pitagóricos,
//referentes a una escala DORICA (= Jonica medieval = mayor moderna)
//y en relación a la frecuencia (no al largo de cuerda (longitud = 1 / fq)) 

export const unison = x => x;
export const second = x => (9 * x) / 8;
export const third = x => (81 * x) / 64;
export const fourth = x => (4 * x) / 3;
export const fifth = x => (3 * x) / 2;
export const sixth = x => (27 * x) / 16;
export const seventh = x => (243 * x) / 128;
export const octave = x => 2 * x;