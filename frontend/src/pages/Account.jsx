import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import api, { formatApiError } from "@/lib/api";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";

export default function Account() {
  const { user, logout, refresh } = useAuth();
  const nav = useNavigate();
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user === false) nav("/login");
  }, [user, nav]);

  useEffect(() => {
    if (!user || user === false) return;
    setName(user.name || "");
    Promise.all([
      api.get("/orders").then((r) => setOrders(r.data)).catch(() => setOrders([])),
      api.get("/wishlist").then((r) => setWishlist(r.data)).catch(() => setWishlist([])),
      api.get("/addresses").then((r) => setAddresses(r.data)).catch(() => setAddresses([])),
    ]);
  }, [user]);

  if (!user || user === false) {
    return <div className="max-w-3xl mx-auto px-6 py-24 text-center text-[#8A837A]">Loading…</div>;
  }

  const saveProfile = async () => {
    setSaving(true);
    try {
      await api.patch("/profile", { name });
      await refresh();
      toast.success("Profile updated");
    } catch (e) {
      toast.error(formatApiError(e));
    } finally { setSaving(false); }
  };

  const removeWishlist = async (id) => {
    try {
      await api.delete(`/wishlist/${id}`);
      setWishlist((w) => w.filter((p) => p.id !== id));
    } catch (e) { toast.error(formatApiError(e)); }
  };

  return (
    <div data-testid="account-page" className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">Account</p>
          <h1 className="mt-4 font-serif text-5xl md:text-6xl text-[#2D2D2D] tracking-tight">Hello, {user.name?.split(" ")[0] || "friend"}.</h1>
          <p className="mt-3 text-[#8A837A]">{user.email}</p>
        </div>
        <button
          type="button"
          data-testid="account-logout"
          onClick={async () => { await logout(); nav("/"); }}
          className="text-xs tracking-[0.28em] uppercase border border-[#4A3B32] rounded-full px-6 py-3 text-[#4A3B32] hover:bg-[#4A3B32] hover:text-[#FDFBF7] transition-colors"
        >
          Sign out
        </button>
      </div>

      <Tabs defaultValue="dashboard" className="mt-12">
        <TabsList className="bg-transparent border-b border-[#E6E2D8] w-full justify-start gap-6 rounded-none overflow-x-auto">
          {["dashboard", "orders", "addresses", "wishlist", "profile"].map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              data-testid={`account-tab-${t}`}
              className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[#4A3B32] data-[state=active]:shadow-none pb-3 text-xs tracking-[0.24em] uppercase"
            >
              {t}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="dashboard" className="pt-10">
          <div className="grid md:grid-cols-3 gap-6">
            <StatCard label="Orders" value={orders.length} />
            <StatCard label="Wishlist" value={wishlist.length} />
            <StatCard label="Addresses" value={addresses.length} />
          </div>
          <p className="mt-10 text-[#4A3B32]/80 leading-relaxed max-w-2xl">Track orders, edit shipping addresses, and manage everything about your Honique account here.</p>
        </TabsContent>

        <TabsContent value="orders" className="pt-10">
          {orders.length === 0 ? (
            <p className="text-[#8A837A]">You haven't placed any orders yet. <Link to="/shop" className="border-b border-[#4A3B32] text-[#4A3B32]">Browse the shop</Link>.</p>
          ) : (
            <ul className="divide-y divide-[#E6E2D8] border-y border-[#E6E2D8]">
              {orders.map((o) => (
                <li key={o.id} data-testid={`order-row-${o.order_number}`} className="py-6 flex flex-wrap items-center gap-6">
                  <div>
                    <p className="text-xs tracking-[0.28em] uppercase text-[#8A837A]">Order</p>
                    <p className="font-serif text-lg text-[#4A3B32]">{o.order_number}</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.28em] uppercase text-[#8A837A]">Placed</p>
                    <p className="text-sm">{new Date(o.created_at).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.28em] uppercase text-[#8A837A]">Items</p>
                    <p className="text-sm">{o.items.length}</p>
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.28em] uppercase text-[#8A837A]">Total</p>
                    <p className="font-serif text-lg text-[#4A3B32]">${o.total.toFixed(2)}</p>
                  </div>
                  <div className="ml-auto text-xs tracking-[0.28em] uppercase text-[#2A4B3C]">{o.status}</div>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="addresses" className="pt-10">
          {addresses.length === 0 ? (
            <p className="text-[#8A837A]">No saved addresses yet — one will be added after your first order.</p>
          ) : (
            <ul className="grid md:grid-cols-2 gap-6">
              {addresses.map((a) => (
                <li key={a.id} className="p-6 border border-[#E6E2D8]">
                  <p className="font-serif text-lg text-[#4A3B32]">{a.full_name}</p>
                  <p className="text-sm text-[#4A3B32]/80 mt-2">{a.line1}{a.line2 ? `, ${a.line2}` : ""}</p>
                  <p className="text-sm text-[#4A3B32]/80">{a.city}, {a.state} {a.postal_code}</p>
                  <p className="text-sm text-[#4A3B32]/80">{a.country}</p>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="wishlist" className="pt-10">
          {wishlist.length === 0 ? (
            <p className="text-[#8A837A]">Your wishlist is empty. Tap the heart icon on any product to save it.</p>
          ) : (
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {wishlist.map((p) => (
                <li key={p.id} data-testid={`wishlist-${p.slug}`} className="group">
                  <Link to={`/product/${p.slug}`}>
                    <img src={p.image} alt={p.name} className="aspect-[4/5] w-full object-cover" />
                  </Link>
                  <div className="mt-3 flex items-start justify-between">
                    <div>
                      <p className="font-serif text-lg text-[#2D2D2D]">{p.name}</p>
                      <p className="text-sm text-[#8A837A]">${p.price.toFixed(2)}</p>
                    </div>
                    <button
                      type="button"
                      data-testid={`wishlist-remove-${p.slug}`}
                      onClick={() => removeWishlist(p.id)}
                      className="text-xs tracking-[0.22em] uppercase text-[#8A837A] hover:text-[#4A3B32] transition-colors"
                    >Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="profile" className="pt-10 max-w-xl">
          <label className="block">
            <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Name</span>
            <Input data-testid="profile-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-2 rounded-none border-0 border-b border-[#E6E2D8] bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0" />
          </label>
          <label className="block mt-6">
            <span className="text-xs tracking-[0.22em] uppercase text-[#8A837A]">Email</span>
            <Input value={user.email} readOnly className="mt-2 rounded-none border-0 border-b border-[#E6E2D8] bg-transparent focus-visible:ring-0 focus-visible:border-[#4A3B32] px-0 opacity-60" />
          </label>
          <button
            type="button"
            onClick={saveProfile}
            disabled={saving}
            data-testid="profile-save"
            className="hf-btn-primary rounded-full mt-8 px-10 py-4 text-xs tracking-[0.28em] uppercase"
          >{saving ? "Saving…" : "Save changes"}</button>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="p-8 border border-[#E6E2D8] bg-[#FAF8F5]">
      <p className="text-xs tracking-[0.32em] uppercase text-[#8A837A]">{label}</p>
      <p className="mt-4 font-serif text-4xl text-[#4A3B32]">{value}</p>
    </div>
  );
}
