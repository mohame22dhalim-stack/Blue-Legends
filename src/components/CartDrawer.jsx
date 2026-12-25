import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from "lucide-react";
import { ACADEMY_WHATSAPP } from "../data/academyData";

const CartDrawer = ({ open, onClose, items, onUpdateQty, onRemove, onClear }) => {
  if (!open) return null;

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const checkoutViaWhatsApp = () => {
    const lines = items.map(
      (i) => `- ${i.name} x${i.qty} (${i.price * i.qty} EGP)`
    );
    const msg = encodeURIComponent(
      `Hello Blue Legends Store! I would like to order:\n${lines.join("\n")}\nTotal: ${total} EGP`
    );
    window.open(`https://wa.me/${ACADEMY_WHATSAPP}?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-[80] flex justify-end bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-cyan-400/20 bg-[#08203B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="text-cyan-400" size={20} />
            <h3 className="text-lg font-black text-white">Your Gear Bag</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-full bg-white/10 p-2 text-white hover:bg-cyan-400 hover:text-[#071D35] transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-slate-300">
              <ShoppingBag size={44} className="text-cyan-400/40" />
              <p className="mt-4 font-bold text-white">Your cart is empty</p>
              <p className="mt-1 text-sm text-slate-400">
                Browse goggles, caps, and training gear from the store.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate text-sm font-bold text-white">{item.name}</h4>
                    <p className="mt-0.5 text-xs font-semibold text-cyan-300">
                      {item.price * item.qty} EGP
                    </p>
                    <div className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-white/10 px-2 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="p-0.5 text-white hover:text-cyan-300 cursor-pointer"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="min-w-5 text-center text-xs font-bold text-white">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label="Increase quantity"
                        className="p-0.5 text-white hover:text-cyan-300 cursor-pointer"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                    className="rounded-full p-2 text-slate-400 hover:bg-red-500/20 hover:text-red-300 transition cursor-pointer"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-white/10 px-6 py-5 space-y-3">
            <div className="flex items-center justify-between text-base">
              <span className="font-semibold text-slate-300">Total</span>
              <span className="text-xl font-black text-cyan-300">{total} EGP</span>
            </div>
            <button
              type="button"
              onClick={checkoutViaWhatsApp}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 py-3.5 text-sm font-black text-[#071D35] transition hover:bg-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.5)] cursor-pointer"
            >
              <MessageCircle size={18} />
              Order via WhatsApp
            </button>
            <button
              type="button"
              onClick={onClear}
              className="w-full py-1.5 text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
