import katex from "katex";

export default function EquationBlock({
  equation,
  number,
}) {
  const safeEquationHtml = katex.renderToString(String(equation || ""), {
    displayMode: true,
    throwOnError: false,
    trust: false,
    strict: "warn",
  });

  return (
    <div className="my-10 flex justify-center">
      <div className="flex items-center gap-6">
        <div dangerouslySetInnerHTML={{ __html: safeEquationHtml }} />

        {number && (
          <span className="text-gray-500">
            ({number})
          </span>
        )}
      </div>
    </div>
  );
}
