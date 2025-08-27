import Lex, { useClient, useRef } from "@lek-js/lex"
import Note from "../note"
import Piece from "../piece"
import { notes } from "../consts";
import { getPiecesToContainer, setPiece } from "../local-pieces";

const NoteButtons = ({onClick=()=>{}}) =>
{
    return <>
    {
        notes.map(fqName => <button  onClick={ () => { onClick({ fqName, durationName:"long" }) } }>
            <Note fqName={fqName} durationName="long"/>
        </button>)
    }
    <br />
    {
        notes.map(fqName => <button  onClick={ () => { onClick({ fqName, durationName:"short" }) } }>
            <Note fqName={fqName} durationName="short"/>
        </button>)
    }
    </>
}

const PieceCreator = ({ piecesContainerRef }) =>
{
    const musicBoardRef = useRef(null);
    const composserIptRef = useRef(null);
    const pieceNameIptRef = useRef(null);

    const addNoteHandler = ({ fqName, durationName }) =>
    {
        const noteButtonRef = useRef(null);

        const deleteNoteHandler = () =>
        {
            noteButtonRef.current.remove();
        }

        const noteButton = <button ref={noteButtonRef} onClick={deleteNoteHandler}>
            <Note fqName={fqName} durationName={durationName}/>
        </button>

        musicBoardRef.current.appendChild(noteButton);
    }

    const createHandler = () =>
    {
        if(!composserIptRef.current.value || !pieceNameIptRef.current.value)
        {
            alert("Nombre y compositor pls");
            return;
        }
        const notes = Array.from(musicBoardRef.current.children)
        .map(noteButton => noteButton.children[0]);

        const namePiece = pieceNameIptRef.current.value;
        const compossername = composserIptRef.current.value;

        const piece = <Piece name={namePiece} composser={compossername}>
            {...notes}
        </Piece>;

        piecesContainerRef.current.appendChild(piece);

        setPiece(namePiece, compossername, notes)

        Array.from(musicBoardRef.current.children).forEach(ch=>ch.remove());
        composserIptRef.current.value = "";
        pieceNameIptRef.current.value = "";
    }

    useClient(() =>
    {
        getPiecesToContainer(piecesContainerRef);
    })

    return <div className="piece-creator">
        <h1>Creador de Música</h1>

        <h4>Nombre compositor(a):</h4>
        <input type="text" ref={composserIptRef}/>
        <h4>Nombre de la obra:</h4>
        <input type="text" ref={pieceNameIptRef}/>

        <h4>Panel de notas</h4>
        <section>
            <NoteButtons onClick={addNoteHandler}/>
        </section>
        <h4>Tu musica:</h4>
        <section ref={musicBoardRef}></section>
        <button onClick={createHandler}>Crear!</button>
    </div>
}

export default PieceCreator;