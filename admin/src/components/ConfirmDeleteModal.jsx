const ConfirmDeleteModal = ({ onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg text-center">
        <h3 className="text-lg font-semibold mb-4">
          Delete this product?
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          This action cannot be undone.
        </p>

        <div className="flex justify-center gap-3">
          <button
            onClick={onCancel}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;
