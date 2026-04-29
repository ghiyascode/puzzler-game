

const COLORS = ["#f97316", "#22c55e", "#3b82f6", "#eab308"];

function PuzzlePiece({ piece }) {
  return (
    <div
      style={{ backgroundColor: piece.color }}
      className="inline-flex items-center justify-center w-20 h-20 rounded-lg text-white font-bold shadow"
    >
      {piece.label}
    </div>
  );
}

function Problem2() {
  
  const pieces = [0, 1, 2, 3].map((id) => ({
    id: id,
    label: `${id + 1}`,
    color: COLORS[id],
  }));

  return (
    <section className="problem-view p-6">
      <h2 className="text-xl font-semibold mb-2">Problem 2: Creating components</h2>
      <p className="text-gray-700 mb-4">
        Create a <code>PuzzlePiece</code> component and render all pieces using .map().
      </p>

      <div className="flex flex-wrap gap-3">
        {pieces.map((piece) => (
          <PuzzlePiece key={piece.id} piece={piece} />
        ))}
      </div>
    </section>
  );
}

export default Problem2;
