import { PUZZLE_PIECES_P3 } from "../config.jsx";

function PuzzlePiece({ piece }) {
  return (
    <div
      className="inline-flex items-center justify-center w-20 h-20 rounded-lg text-white font-bold shadow"
      style={{ backgroundColor: piece.color }}
    >
      {piece.label}
    </div>
  );
}


function Board({ pieces }) {
  return (
    <div className="grid grid-cols-2 gap-3 w-fit">
      {pieces.map((piece) => (
        <PuzzlePiece key={piece.id} piece={piece} />
      ))}
    </div>
  );
}

function Problem3() {
  
  const pieces = PUZZLE_PIECES_P3;

  return (
    <section className="problem-view p-6">
      <h2 className="text-xl font-semibold mb-2">Problem 3: Moving data between components</h2>
      <p className="text-gray-700 mb-4">
        Pass <code>pieces</code> from Problem3 to <code>Board</code>; Board passes each <code>piece</code> to <code>PuzzlePiece</code>.
      </p>

      <Board pieces={pieces} />
    </section>
  );
}

export default Problem3;
