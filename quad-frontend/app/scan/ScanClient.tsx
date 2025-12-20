"use client";

export default function ScanClient() {
  return (
    <div className="w-full max-w-xl mx-auto mt-24 px-4">
      <h1 className="text-2xl font-semibold mb-2">Scan an image</h1>

      <p className="text-sm text-neutral-400 mb-6">
        Upload an image to analyze its structure.
      </p>

      <div className="border border-dashed border-neutral-700 rounded-lg p-6 mb-4">
        <input
          type="file"
          accept="image/*"
          className="block w-full text-sm text-neutral-300
                     file:mr-4 file:py-2 file:px-4
                     file:rounded file:border-0
                     file:text-sm file:bg-neutral-800
                     file:text-neutral-200
                     hover:file:bg-neutral-700"
        />
      </div>

      <button
        disabled
        className="w-full py-2 rounded-md bg-neutral-800 text-sm text-neutral-400 cursor-not-allowed"
      >
        Scan image
      </button>

      <div className="mt-10 border border-neutral-800 rounded-lg p-4 text-sm text-neutral-500">
        Scan results will appear here.
      </div>
    </div>
  );
}
