import Lex, { useRef } from "@lek-js/lex";
import { playMusic } from "../play-music";
import { notes } from "../consts";
import { removePiece } from "../local-pieces";

const useAuditPiece = (musicContainerRef) => () =>
{
    const musicContainerChilds = Array.from(musicContainerRef.current.children);
    const fqNames = musicContainerChilds.map(ch => ch.getAttribute("fqName"));

    let lastIntervalIsJump = false;
    let lastDistance = null;
    const errorNotes = [];
    for(let i = 0; i < fqNames.length - 1; i++)
    {
        const fqName1 = fqNames[i];
        const fqName2 = fqNames[i+1];

        const distance = notes.indexOf(fqName1) - notes.indexOf(fqName2);
        if(![0, 1, 2, 3, 4, 7].includes(Math.abs(distance)))
        {
            errorNotes.push(musicContainerChilds[i]);
            errorNotes.push(musicContainerChilds[i+1]);
        }
        if(lastIntervalIsJump && (Math.abs(distance) != 1 || Math.sign(distance) === Math.sign(lastDistance)))
        {
            errorNotes.push(musicContainerChilds[i-1]);
            errorNotes.push(musicContainerChilds[i]);
            errorNotes.push(musicContainerChilds[i+1]);
        }

        lastDistance = distance;
        lastIntervalIsJump = Math.abs(distance) > 1;
    }
    errorNotes.forEach(n =>
    {
        n.classList.add("red-error");
    });
}

const Piece = ({children, name="", composser=""}) =>
{
    const selfRef = useRef(null);
    const buttonRef = useRef(null);
    const musicContainerRef = useRef(null);
    const enabledDeleteRef = useRef(null);
    const deleteButtonRef = useRef(null);

    const musicData = children.map(ch => ({
        fq: +ch.getAttribute("fq"),
        duration: +ch.getAttribute("duration")
    }));
    const playHandler = () =>
    {
        buttonRef.current.disabled = true;

        const childrenList = [...children];
        let lastChildren;
        const changeNoteCallback = () =>
        {
            const currentCh = childrenList.shift();

            if(lastChildren)
            {
                lastChildren.classList.remove("playing-note");
            }
            if(currentCh)
            {
                currentCh.classList.add("playing-note");
                lastChildren = currentCh;
            }
            else
            {
                buttonRef.current.disabled = false; //on end
            }
        }
        playMusic(musicData, changeNoteCallback);
    }
    const deleteHandler = () =>
    {
        selfRef.current.remove();
        removePiece(name);
    }
    const enableDeleteHandler = () =>
    {
        deleteButtonRef.current.disabled = !enabledDeleteRef.current.checked;
    }

    return <article ref={selfRef} className="piece">
        <h3>{name}</h3>
        <h5>{composser}</h5>
        <div className="music" ref={musicContainerRef}>
            {children}
        </div>
        <button ref={buttonRef} onClick={playHandler}>Play</button>
        <button onClick={useAuditPiece(musicContainerRef)}>Revisar</button>
        <button onClick={deleteHandler} disabled ref={deleteButtonRef}>Eliminar</button>
        Permitir Borrar: <input type="checkbox" ref={enabledDeleteRef} onChange={enableDeleteHandler}/>
    </article>
}

export default Piece;