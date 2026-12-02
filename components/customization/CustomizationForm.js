"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Save, ShoppingCart, UploadCloud, X, Check } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import ColorSelector from "@/components/ui/ColorSelector";
import Button from "@/components/ui/Button";
import { velvetColors } from "@/data/products";
import { img } from "@/data/images";
import { useCart } from "@/context/CartContext";
import { formatPKR, cn } from "@/lib/utils";

const styles = [
  { name: "Floral Embroidery", price: 1499, image: img.velvet[0] },
  { name: "Pearl Handle", price: 1899, image: img.velvet[2] },
  { name: "Evening Clutch", price: 1299, image: img.velvet[1] },
  { name: "Classic Tote", price: 1399, image: img.floralBag[0] },
];
const flowers = [["Roses", 0], ["Peonies", 150], ["Mixed Blossoms", 100], ["Cherry Blossoms", 120]];
const details = [["Pearl beads", 150], ["Gold chain strap", 200], ["Name embroidery", 250], ["Satin bow", 100]];
const tints = { Burgundy: "bg-[#6B1F3A]", "Rose Pink": "bg-[#E8A5B5]", Cream: "bg-[#F3E6D0]", Black: "bg-[#2B2328]", Emerald: "bg-[#1F5A44]", Navy: "bg-[#2B4C8C]" };

export default function CustomizationForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const { addItem, notify } = useCart();
  const fileRef = useRef(null);
  const [color, setColor] = useState("Burgundy");
  const [style, setStyle] = useState(styles[0].name);
  const [flower, setFlower] = useState(flowers[0][0]);
  const [extras, setExtras] = useState([]);
  const [notes, setNotes] = useState("");
  const [ref, setRef] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => { try { const s = JSON.parse(localStorage.getItem("petalicious-customization")); if (s) { setColor(s.color); setStyle(s.style); setFlower(s.flower); setExtras(s.details || []); setNotes(s.notes || ""); } } catch {} }, []);
  useEffect(() => () => { if (ref) URL.revokeObjectURL(ref.url); }, [ref]);

  const st = styles.find((s) => s.name === style);
  const price = useMemo(() => st.price + (flowers.find((f) => f[0] === flower)?.[1] || 0) + extras.reduce((s, e) => s + (details.find((d) => d[0] === e)?.[1] || 0), 0), [st, flower, extras]);
  const toggle = (d) => setExtras((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d]));
  const custom = { color, style, flower, details: extras, notes: notes.trim(), hasReference: !!ref };

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) return notify("Please upload an image file");
    if (f.size > 5 * 1024 * 1024) return notify("Image must be under 5 MB");
    setRef({ url: URL.createObjectURL(f), name: f.name });
  };
  const save = () => { try { localStorage.setItem("petalicious-customization", JSON.stringify(custom)); } catch {} setSaved(true); notify("Customization saved"); };
  const add = () => { addItem({ slug: "customize-bag", name: "Custom Velvet Bag", price, image: st.image, color, custom }, 1); router.push("/cart"); };
  const h = "mb-3 font-serif text-lg text-wine";

  return (
    <div className="container-p py-10">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-blush shadow-soft">
            <SafeImage key={st.image} src={st.image} alt={`${style} preview`} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            <div aria-hidden="true" className={cn("absolute inset-0 mix-blend-color opacity-60 transition-colors duration-500", tints[color])} />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 p-3 text-xs backdrop-blur">
              <b className="text-wine">Live preview:</b> {color} · {style} · {flower}. Colour tint is an approximation; the final bag is made to your selections.
            </div>
          </div>
        </div>
        <div className="space-y-8">
          <div><h1 className="text-4xl text-wine">Customize Your Bag</h1><p className="mt-2 text-charcoal/70">Make it uniquely yours with your favourite style.</p></div>
          <section><h2 className={h}>Choose Velvet Colour: <span className="text-sm font-normal text-charcoal/70">{color}</span></h2><ColorSelector colors={velvetColors} value={color} onChange={setColor} /></section>
          <section>
            <h2 className={h}>Select Style</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {styles.map((s) => (
                <button key={s.name} onClick={() => setStyle(s.name)} aria-pressed={style === s.name} className={cn("overflow-hidden rounded-xl border-2 bg-white text-center text-xs transition", style === s.name ? "border-rose shadow-soft" : "border-transparent")}>
                  <div className="relative aspect-square"><SafeImage src={s.image} alt={s.name} fill sizes="120px" className="object-cover" /></div>
                  <span className="block p-2 font-medium">{s.name}<span className="block text-charcoal/60">{formatPKR(s.price)}</span></span>
                </button>
              ))}
            </div>
          </section>
          <section><h2 className={h}>Floral Decoration</h2>
            <div className="flex flex-wrap gap-2">{flowers.map(([n, p]) => (
              <button key={n} onClick={() => setFlower(n)} aria-pressed={flower === n} className={cn("rounded-full border px-4 py-2 text-sm transition", flower === n ? "border-wine bg-wine text-white" : "border-rose/30 bg-white")}>{n}{p ? ` +${p}` : ""}</button>
            ))}</div>
          </section>
          <section><h2 className={h}>Decorative Details</h2>
            <div className="grid gap-2 sm:grid-cols-2">{details.map(([n, p]) => (
              <label key={n} className={cn("flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm", extras.includes(n) ? "border-rose bg-blush/60" : "border-rose/20 bg-white")}>
                <span className="flex items-center gap-2"><input type="checkbox" checked={extras.includes(n)} onChange={() => toggle(n)} className="h-4 w-4 accent-[#A64D65]" />{n}</span><span className="text-charcoal/60">+{p}</span>
              </label>
            ))}</div>
          </section>
          <section><h2 className={h}>Upload Outfit Reference <span className="text-sm font-normal text-charcoal/60">(optional)</span></h2>
            <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="sr-only" id="outfit" />
            {ref ? (
              <div className="relative flex items-center gap-3 rounded-xl border border-rose/20 bg-white p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ref.url} alt="Outfit reference preview" className="h-16 w-16 rounded-lg object-cover" />
                <span className="flex-1 truncate text-sm">{ref.name}</span>
                <button onClick={() => { setRef(null); if (fileRef.current) fileRef.current.value = ""; }} aria-label="Remove reference image" className="rounded-full p-2 hover:bg-blush"><X className="h-4 w-4" /></button>
              </div>
            ) : (
              <label htmlFor="outfit" className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-rose/30 bg-white p-8 text-center text-sm text-charcoal/70 hover:bg-blush/40"><UploadCloud className="h-7 w-7 text-rose" />Click to upload your outfit photo<span className="text-xs">Preview stays on your device · max 5 MB</span></label>
            )}
          </section>
          <section><label htmlFor="notes" className={h + " block"}>Special Instructions</label><textarea id="notes" rows={3} maxLength={300} value={notes} onChange={(e) => setNotes(e.target.value)} className="input" placeholder="Occasion, outfit colours, name to embroider…" /></section>
          <section className="rounded-2xl border border-rose/15 bg-white p-5" aria-label="Customization summary">
            <h2 className={h}>Your Summary</h2>
            <ul className="space-y-1 text-sm text-charcoal/80"><li>Colour: {color}</li><li>Style: {style}</li><li>Flowers: {flower}</li><li>Details: {extras.length ? extras.join(", ") : "None"}</li><li>Outfit reference: {ref ? "Attached" : "None"}</li></ul>
            <p className="mt-3 flex justify-between border-t border-rose/10 pt-3 text-lg font-semibold text-wine"><span>Estimated price</span><span>{formatPKR(price)}</span></p>
            <p className="text-xs text-charcoal/50">Production time: 5–8 working days.</p>
          </section>
          <div className="flex flex-wrap gap-3">
            <Button variant="ghost" onClick={() => router.back()}><ArrowLeft className="h-4 w-4" /> Back</Button>
            <Button variant="outline" onClick={save}>{saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />} Save Customization</Button>
            <Button onClick={add}><ShoppingCart className="h-4 w-4" /> Add to Cart</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
