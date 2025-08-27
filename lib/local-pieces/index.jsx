import Lex, { useClient } from "@lek-js/lex";
import Note from "../note";
import Piece from "../piece";

const KEY = "__PIECES__";

const initPromise = new Promise(resolve =>
{
    useClient(() =>
    {
        if(!localStorage.getItem(KEY)) localStorage.setItem(KEY, "{}");
        resolve();
    });
});

export const setPiece = async(pieceName, pieceComposser, notesArray) =>
{
    await initPromise;
    const notes = notesArray.map(n =>
    ({
        fqName: n.getAttribute("fqName"),
        durationName: n.getAttribute("durationName")
    }));

    const current = JSON.parse(localStorage.getItem(KEY));
    current[pieceName] = { pieceName, pieceComposser, notes };

    localStorage.setItem(KEY, JSON.stringify(current));
}

export const removePiece = async(pieceName) =>
{
    await initPromise;
    const current = JSON.parse(localStorage.getItem(KEY));
    delete current[pieceName];

    localStorage.setItem(KEY, JSON.stringify(current));
}

export const getPiecesToContainer = async(containerRef) =>
{
    await initPromise;
    const piecesData = JSON.parse(localStorage.getItem(KEY));

    Object.values(piecesData).forEach(({ pieceName, pieceComposser, notes }) =>
    {
        const piece = <Piece name={pieceName} composser={pieceComposser}>
        {
            ...notes
            .map(({ fqName, durationName }) => <Note fqName={fqName} durationName={durationName}/>)
        }
        </Piece>;

        containerRef.current.appendChild(piece);
    })
}