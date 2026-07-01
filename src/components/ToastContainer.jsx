import { useApp } from "../context/AppContext";

const tone = {
  success: "border-emerald-500/40 bg-emerald-900/50",
  error: "border-red-500/40 bg-red-900/50",
  info: "border-ruby-500/40 bg-luxe-800/80",
};

const ToastContainer = () => {
  const { toasts } = useApp();

  return (
    <div className="fixed right-4 top-20 z-50 space-y-3">
      {toasts.map((toast) => (
        <div key={toast.id} className={`glass-surface min-w-56 border px-4 py-3 text-sm ${tone[toast.type] || tone.info}`}>
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
