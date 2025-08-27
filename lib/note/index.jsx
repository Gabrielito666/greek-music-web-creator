import Lex from "@lek-js/lex";
import { symbols, frequencys } from "../consts";

const Note = ({ fqName, durationName }) =>
{
    const fq = frequencys[fqName];
    return <h1
        className={durationName + " greek-note"}
        fqName={fqName}
        durationName={durationName}
        fq={fq}
        duration={durationName === "short" ? 250 : 500} //duracion en milisegundos
    >{symbols[fqName]}</h1>;
}

export default Note;