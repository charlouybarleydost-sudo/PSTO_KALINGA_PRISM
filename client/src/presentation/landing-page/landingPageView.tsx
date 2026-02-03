import { Link } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L, { LatLngTuple } from "leaflet";
import { useLandingPageViewModel } from "../../presentation/landing-page/landingPageViewModel";
import { Header } from "./header/header";

// Fix default Leaflet marker icon
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export const LandingPageView = () => {
  const { stats, isLoading } = useLandingPageViewModel();
  const kalingaCenter: LatLngTuple = [17.4484, 121.213];

  const municipalities = [
    { name: "Tabuk City", coords: [17.47378, 121.46799] },
    { name: "Tinglayan", coords: [17.264, 121.1489] },
    { name: "Lubuagan", coords: [17.3528, 121.1758] },
    { name: "Pasil", coords: [17.38901, 121.1582] },
    { name: "Balbalan", coords: [17.44, 121.2006] },
    { name: "Pinukpuk", coords: [17.34, 121.3667] },
    { name: "Rizal", coords: [17.493, 121.6055] },
    { name: "Tanudan", coords: [17.2817, 121.2327] },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-900">
      <Header />

      <main className="pt-24 md:pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          {/* HERO TEXT */}
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-3xl md:text-6xl font-black text-[#003366] leading-tight tracking-tight">
              Transparent Access to <br className="hidden md:block" />
              <span className="text-[#EE2A24]">DOST Projects in Kalinga</span>
            </h1>
            <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-sm md:text-lg leading-relaxed">
              Real-time monitoring of government-supported initiatives. 
              Bridging the gap between data and public awareness.
            </p>
          </div>

          {/* MAP & STATS CONTAINER */}
          <div className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-200">
            <div className="relative">
              
              {/* THE MAP */}
              <div className="h-[350px] md:h-[550px] w-full z-0">
                <MapContainer center={kalingaCenter} zoom={9} scrollWheelZoom={false} className="h-full w-full">
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {municipalities.map((m, idx) => (
                    <Marker key={idx} position={m.coords as LatLngTuple}>
                      <Popup>
                        <span className="font-bold text-[#003366]">{m.name}</span>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>

              {/* DESKTOP FLOATING CTA */}
              <div className="absolute top-4 right-4 z-[1000] hidden md:block">
                <Link to="/map" className="bg-[#003366] hover:bg-[#EE2A24] text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg text-sm">
                  View Detailed Map
                </Link>
              </div>

              {/* STATS PANEL: Responsive Behavior */}
              {/* Mobile: Below Map | Desktop: Floating on Map */}
              <div className="relative md:absolute md:bottom-6 md:left-6 z-[1000] bg-white md:bg-white/90 md:backdrop-blur-md p-5 md:p-6 md:rounded-2xl md:shadow-2xl md:border md:border-slate-200">
                <div className="flex items-center justify-around md:justify-start gap-4 md:gap-10">
                  
                  {/* Total Projects */}
                  <div className="text-center md:text-left">
                    <span className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Projects
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse hidden md:block" />
                      <span className="text-2xl md:text-4xl font-black text-[#003366]">
                        {isLoading ? "..." : stats.totalProjects}
                      </span>
                    </div>
                  </div>

                  <div className="w-px h-8 md:h-12 bg-slate-200" />

                  {/* Municipalities */}
                  <div className="text-center md:text-left">
                    <span className="block text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Districts
                    </span>
                    <span className="text-2xl md:text-4xl font-black text-[#EE2A24]">
                      {municipalities.length}
                    </span>
                  </div>

                  {/* Mobile CTA (Only visible on small screens inside this box) */}
                  <div className="md:hidden">
                    <Link to="/map" className="bg-[#003366] p-3 rounded-lg flex items-center justify-center text-white">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE ONLY LINK REINFORCEMENT */}
          <div className="mt-6 md:hidden">
            <Link to="/map" className="block text-center bg-[#003366] text-white py-4 rounded-xl font-bold">
              Explore All Projects
            </Link>
          </div>

          {/* PRINCIPLES GRID */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Transparency", desc: "Real-time updates on funding and progress." },
              { title: "Local Focus", desc: "Dedicated tracking for Kalinga municipalities." },
              { title: "Engagement", desc: "Bridging the gap between DOST and the public." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-8 h-1 bg-[#EE2A24] mb-4" />
                <h3 className="font-bold text-[#003366] text-lg mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>Q
      </main>

      <footer className="py-8 border-t border-slate-200 bg-white">
        <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest px-4">
          DOST Kalinga • Project Real-time Information & Status Monitor
        </p>
      </footer>
    </div>
  );
};