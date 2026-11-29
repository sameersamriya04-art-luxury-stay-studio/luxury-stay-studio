import { Heart, X } from "lucide-react";
import { scrollToHash } from "../lib/scroll";
import { formatINR, getProduct } from "../services/catalog";
import { useShop } from "../store/shop";
import Drawer from "./Drawer";
import Img from "./Img";

export default function WishlistDrawer() {
  const { panel, closePanel, wishlist, toggleWish, openQuickView } = useShop();
  const open = panel === "wishlist";
  return (
    <Drawer open={open} onClose={closePanel} title={`Wishlist (${wishlist.length})`}>
      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/30">
            <Heart className="h-8 w-8 text-gold" strokeWidth={1.3} />
          </span>
          <p className="display-tight mt-6 text-2xl text-ivory">Nothing saved yet</p>
          <p className="mt-3 max-w-xs text-sm text-mute">Tap the heart on any piece to keep it here for later.</p>
          <button
            onClick={() => {
              closePanel();
              window.setTimeout(() => scrollToHash("#new-arrivals"), 300);
            }}
            className="btn-gold mt-8"
          >
            <span>Browse Pieces</span>
          </button>
        </div>
      ) : (
        <ul className="space-y-4">
          {wishlist.map((id) => {
            const p = getProduct(id);
            if (!p) return null;
            return (
              <li key={id} className="flex items-center gap-4">
                <Img name={p.image} alt="" sizes="80px" className="block h-24 w-20 shrink-0 overflow-hidden" imgClassName="h-full w-full object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ivory">{p.name}</p>
                  <p className="mt-1 text-sm text-mute">{formatINR(p.price)} · demo price</p>
                  <button
                    onClick={() => {
                      closePanel();
                      openQuickView(p.id);
                    }}
                    className="label mt-2 py-1 text-gold hover:text-ivory"
                  >
                    Choose size & add to bag
                  </button>
                </div>
                <button onClick={() => toggleWish(id)} className="flex h-10 w-10 items-center justify-center text-mute hover:text-gold" aria-label={`Remove ${p.name} from wishlist`}>
                  <X className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Drawer>
  );
}
