import { useState } from "react";

export default function Home() {
  const [tab, setTab] = useState("menu");
  const [selected, setSelected] = useState(null);

  const produits = [
    {
      id: 1,
      image: "/images/02.mp4",
      titre: "GSC",
      categorie: "Cali US",
      description: "TOP CALI US",
      prix: [
        { qty: "5g", montant: "€" },
        { qty: "10g", montant: "€" },
        { qty: "25g", montant: "€" },
        { qty: "50g", montant: "€" },
        { qty: "100g", montant: "€" },
      ],
    },
    {
      id: 2,
      image: "/images/01.jpg",
      titre: "Permanent Marker",
      categorie: "Cali US",
      description: "TOP CALI US",
      prix: [
        { qty: "5g", montant: "€" },
        { qty: "10g", montant: "€" },
        { qty: "25g", montant: "€" },
        { qty: "50g", montant: "€" },
        { qty: "100g", montant: "€" },
      ],
    },
  ];

  return (
    <div className="font-sans">
      {/* Header */}
      <div className="bg-black text-white text-center py-3 font-bold">
        CENTRAL FARM59
      </div>
      <div className="bg-gray-100 text-center py-2 text-sm font-medium">
        Livraison offerte à partir de 50€
      </div>

      {/* Contenu principal */}
      <div className="p-4">
        {tab === "menu" && (
          <div className="grid grid-cols-2 gap-4">
            {produits.map((p) => (
              <div
                key={p.id}
                className="bg-white border rounded-lg shadow cursor-pointer overflow-hidden"
                onClick={() => setSelected(p)}
              >
                <img
                  src={p.image}
                  alt={p.titre}
                  className="w-full h-28 object-cover"
                />
                <div className="p-2">
                  <p className="font-bold">{p.titre}</p>
                  <p className="text-xs text-gray-500">{p.categorie}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "pack" && (
          <div className="text-center">
            <p className="mb-3 font-bold">Nos promotions spéciales 🎁</p>
            <img
              src="/images/promo.jpg"
              alt="Pack Promo"
              className="w-full rounded-lg shadow"
            />
          </div>
        )}

        {tab === "infos" && (
          <div className="space-y-3 text-sm">
            <p>📌 Livraison rapide partout dans le 59/62.</p>
            <p>📌 Produits premium soigneusement sélectionnés.</p>
            <p>📌 Paiement sécurisé et discret.</p>
            <p>📌 Service client disponible 7j/7.</p>
            <p>📌 Offres spéciales pour les fidèles.</p>
          </div>
        )}

        {tab === "canal" && (
          <div className="text-center">
            <p className="mb-3">Rejoignez notre canal Telegram 📢</p>
            <a
              href="https://t.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
            >
              Ouvrir le canal
            </a>
          </div>
        )}

        {tab === "contact" && (
          <div className="text-center">
            <p className="mb-3">Contactez-nous 📞</p>
            <a
              href="https://t.me/Centralfarm591"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg shadow"
            >
              Envoyer un message
            </a>
          </div>
        )}
      </div> {/* ✅ fermeture correcte du div p-4 */}

      {/* Popup produit détaillé */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-white w-11/12 max-w-md rounded-xl p-4 relative">
            <button
              className="absolute top-2 left-2 text-sm text-gray-500"
              onClick={() => setSelected(null)}
            >
              ← Retour
            </button>

            <img
              src={selected.image}
              alt={selected.titre}
              className="w-full h-40 object-cover rounded-md mb-3"
            />
            <h2 className="text-xl font-bold mb-1">{selected.titre}</h2>
            <p className="text-sm text-gray-500 mb-2">{selected.categorie}</p>
            <p className="mb-3">{selected.description}</p>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {selected.prix.map((p, i) => (
                <div
                  key={i}
                  className="border rounded-lg py-2 text-center font-medium"
                >
                  {p.qty} : {p.montant}
                </div>
              ))}
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg mb-2">
              Commander via Telegram
            </button>
            <button className="w-full bg-green-500 text-white py-2 rounded-lg">
              Commander via Session
            </button>
          </div>
        </div>
      )}

      {/* Navigation bas */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2">
        {[
          { key: "menu", label: "Menu", icon: "🏠" },
          { key: "pack", label: "Pack Promo", icon: "⭐" },
          { key: "infos", label: "Infos", icon: "ℹ️" },
          { key: "canal", label: "Canal", icon: "📢" },
          { key: "contact", label: "Contact", icon: "✉️" },
        ].map((item) => (
          <button
            key={item.key}
            className={`flex flex-col items-center text-sm ${
              tab === item.key ? "text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setTab(item.key)}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </div> // ✅ fermeture du div font-sans
  );
}
