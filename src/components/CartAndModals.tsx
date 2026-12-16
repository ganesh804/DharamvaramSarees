"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { CloseIcon, BagIcon, HeartIcon, PlusIcon } from "./Icons";

export function CartAndModals() {
  const {
    bag,
    wishlist,
    bagOpen,
    wishlistOpen,
    storeModalOpen,
    toast,
    setBagOpen,
    setWishlistOpen,
    setStoreModalOpen,
    removeFromBag,
    updateQty,
    addToBag,
    toggleWishlist,
  } = useStore();

  const total = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      {/* Floating Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-[#1A1412] text-white px-5 py-2.5 rounded-full shadow-2xl border border-[#C89B3C]/40 text-xs font-medium tracking-wide flex items-center gap-2.5 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#C89B3C]" />
          {toast}
        </div>
      )}

      {/* Shopping Bag Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end bg-black/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200">
              <div className="flex items-center gap-2.5">
                <BagIcon className="w-5 h-5 text-[#7A1228]" />
                <h3 className="text-lg font-semibold tracking-tight">Your Bag ({bag.reduce((s, i) => s + i.qty, 0)})</h3>
              </div>
              <button
                onClick={() => setBagOpen(false)}
                className="p-2 rounded-full hover:bg-stone-100 transition"
                aria-label="Close bag"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {bag.length === 0 ? (
                <div className="text-center py-16 text-stone-500 text-sm">
                  Your Sri Dharmavaram Silks bag is empty. Explore the rack or Try the Look to add pieces.
                </div>
              ) : (
                bag.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-4 border-b border-stone-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-lg bg-stone-50 border border-stone-200"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-stone-900 truncate">{item.name}</p>
                      {item.meta && <p className="text-xs text-stone-500 mt-0.5">{item.meta}</p>}
                      <p className="text-sm font-medium text-[#7A1228] mt-1">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="inline-flex items-center border border-stone-200 rounded-full text-xs">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="px-2.5 py-1 hover:bg-stone-100 rounded-l-full"
                          >
                            −
                          </button>
                          <span className="px-2 font-medium">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="px-2.5 py-1 hover:bg-stone-100 rounded-r-full"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromBag(item.id)}
                          className="text-xs text-stone-400 hover:text-[#7A1228]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {bag.length > 0 && (
              <div className="p-6 border-t border-stone-200 bg-[#FBF9F6]">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-stone-600">Subtotal</span>
                  <span className="text-xl font-bold text-stone-900">
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
                <button
                  onClick={() => {
                    alert("Thank you for exploring Sri Dharmavaram Silks! Checkout is simulated in this showcase.");
                  }}
                  className="w-full py-3.5 rounded-full bg-[#7A1228] text-white font-semibold text-sm hover:bg-[#5E0D1E] transition shadow-lg"
                >
                  Proceed to Heritage Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end bg-black/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200">
              <div className="flex items-center gap-2.5">
                <HeartIcon className="w-5 h-5 text-[#7A1228]" filled />
                <h3 className="text-lg font-semibold tracking-tight">Saved Silks ({wishlist.length})</h3>
              </div>
              <button
                onClick={() => setWishlistOpen(false)}
                className="p-2 rounded-full hover:bg-stone-100 transition"
                aria-label="Close wishlist"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {wishlist.length === 0 ? (
                <div className="text-center py-16 text-stone-500 text-sm">
                  Tap the heart on any saree or look to save it here.
                </div>
              ) : (
                wishlist.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 pb-4 border-b border-stone-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-lg bg-stone-50 border border-stone-200"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-stone-900 truncate">{item.name}</p>
                      <p className="text-xs text-[#7A1228] font-medium mt-0.5">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <button
                      onClick={() => addToBag(item)}
                      className="p-2 rounded-full bg-stone-900 text-white hover:bg-[#7A1228] transition"
                      title="Move to bag"
                    >
                      <PlusIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleWishlist(item)}
                      className="p-2 text-stone-400 hover:text-stone-700"
                      title="Remove"
                    >
                      <CloseIcon className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Visit the Store Modal */}
      {storeModalOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          onClick={() => setStoreModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-[#C89B3C]/30 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setStoreModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-stone-100"
              aria-label="Close modal"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C89B3C] font-semibold">
              FLAGSHIP SHOWROOM
            </p>
            <h3 className="text-3xl font-serif font-semibold text-[#1A1412] mt-1">
              Sri Dharmavaram Silks · Andhra Pradesh
            </h3>
            <p className="text-sm text-stone-600 mt-3 leading-relaxed">
              Experience pure mulberry pattu and silver-core zari in person. Private bridal appointments include loom consultations and custom blouse tailoring.
            </p>
            <div className="mt-5 space-y-2.5 text-sm bg-[#FBF9F6] p-4 rounded-2xl border border-stone-200/80">
              <p><strong className="text-[#7A1228]">Dharmavaram Loom Atelier:</strong> Main Bazaar Road, Dharmavaram 515671</p>
              <p><strong className="text-[#7A1228]">Vijayawada Heritage House:</strong> MG Road, Vijayawada 520010</p>
              <p><strong className="text-[#7A1228]">Hours:</strong> Tue – Sun · 10:00 AM – 8:30 PM</p>
            </div>
            <button
              onClick={() => setStoreModalOpen(false)}
              className="mt-6 w-full py-3 rounded-full bg-[#7A1228] text-white text-sm font-semibold hover:bg-[#5E0D1E] transition"
            >
              Book a Private Viewing
            </button>
          </div>
        </div>
      )}
    </>
  );
}
