import * as intervals from "../intervals";

export const notes = [
    "C1", "D1", "E1", "F1", "G1", "A1", "B1",
    "C2", "D2", "E2", "F2", "G2", "A2", "B2", "C3"
]

export const symbols = 
{
    C1: "E", D1: "𝈩", E1: "𝈫", F1: "𝈬", G1: "𝈓", A1: "C", B1: "K",
    C2: "𝈳", D2: "𝈶", E2: "𝈸", F2: "N", G2: "𝈼", A2: "𝈿", B2: "K'", C3: "𝈳'"
} //La E1 está al revez... no encontre el char correcto

const BASE_FQ = 440;

export const frequencys =
{
    C1: intervals.unison(BASE_FQ),
    D1: intervals.second(BASE_FQ),
    E1: intervals.third(BASE_FQ),
    F1: intervals.fourth(BASE_FQ),
    G1: intervals.fifth(BASE_FQ),
    A1: intervals.sixth(BASE_FQ),
    B1: intervals.seventh(BASE_FQ),
    C2: intervals.octave(BASE_FQ),
    D2: intervals.octave(intervals.second(BASE_FQ)),
    E2: intervals.octave(intervals.third(BASE_FQ)),
    F2: intervals.octave(intervals.fourth(BASE_FQ)),
    G2: intervals.octave(intervals.fifth(BASE_FQ)),
    A2: intervals.octave(intervals.sixth(BASE_FQ)),
    B2: intervals.octave(intervals.seventh(BASE_FQ)),
    C3: intervals.octave(intervals.octave(BASE_FQ))
}