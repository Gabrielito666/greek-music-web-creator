import Lex, { useRef } from "@lek-js/lex";
import PieceCreator from "./lib/piece-creator";

const Main = () =>
{
    const piecesContainerRef = useRef(null);
    return <main>
        <PieceCreator piecesContainerRef={piecesContainerRef}/>
        <section ref={piecesContainerRef}></section>
    </main>
}

export default Main;