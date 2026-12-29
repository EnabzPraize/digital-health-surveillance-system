import React, { useState, useEffect, useRef, useMemo } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { geoIdentity, geoPath } from 'd3-geo';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';

const ALL_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'Abuja (FCT)'
];

const SEVERITY_RANK = { High: 3, Moderate: 2, Low: 1 };

const normalize = (name) => {
  if (!name || typeof name !== 'string') return '';
  let cleaned = name
    .toLowerCase()
    .trim()
    .replace(/\s+state\b/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (
    cleaned === 'federal capital territory' ||
    cleaned === 'abuja federal capital territory' ||
    cleaned === 'abuja fct' ||
    cleaned === 'abuja' ||
    cleaned === 'fct'
  ) {
    return 'fct';
  }

  if (cleaned === 'nassarawa' || cleaned === 'nasarawa') {
    return 'nasarawa';
  }

  return cleaned;
};

const NORMALIZED_STATE_MAP = ALL_STATES.reduce((acc, stateName) => {
  acc[normalize(stateName)] = stateName;
  return acc;
}, {});

const Surveillance = () => {
  const { currentUser } = useAuth();

  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [geoData, setGeoData] = useState(null);
  const [geoLoading, setGeoLoading] = useState(true);
  const [geoError, setGeoError] = useState('');

  const [hoveredState, setHoveredState] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const mapContainerRef = useRef(null);

  useEffect(() => {
    const fetchActiveAlerts = async () => {
      try {
        setLoading(true);
        setError('');
        const q = query(collection(db, 'alerts'), where('status', '==', 'active'));
        const snap = await getDocs(q);
        const fetched = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setAlerts(fetched);
      } catch (err) {
        console.error('Error fetching active alerts:', err);
        setError('Failed to load surveillance data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchActiveAlerts();
  }, []);

  useEffect(() => {
    let isMounted = true;
    const loadGeoJson = async () => {
      try {
        setGeoLoading(true);
        setGeoError('');
        const mod = await import('../data/nigeria-adm1.geojson?raw');
        const parsed = JSON.parse(mod.default);
        if (!isMounted) return;

        // console.log(
        //   parsed.features.length,
        //   parsed.features[0].geometry.type,
        //   parsed.features[0].geometry.coordinates[0][0][0]
        // );

        if (Array.isArray(parsed?.features)) {
          parsed.features.forEach((feature) => {
            const shapeName = feature?.properties?.shapeName;
            if (!NORMALIZED_STATE_MAP[normalize(shapeName)]) {
              console.warn(`Unmatched GeoJSON state: "${shapeName}"`);
            }
          });
        }

        setGeoData(parsed);
      } catch (err) {
        console.error('Error loading Nigeria GeoJSON:', err);
        if (isMounted) {
          setGeoError('Failed to load map boundaries.');
        }
      } finally {
        if (isMounted) {
          setGeoLoading(false);
        }
      }
    };

    loadGeoJson();
    return () => {
      isMounted = false;
    };
  }, []);

  const getInitials = (email) => {
    if (!email) return 'HW';
    return email.substring(0, 2).toUpperCase();
  };

  const getStateData = (name) => {
    const targetNorm = normalize(name);
    const stateAlerts = alerts.filter(
      (a) => normalize(a.location) !== 'nationwide' && normalize(a.location) === targetNorm
    );
    if (stateAlerts.length === 0) {
      return {
        risk: 'No outbreak',
        fill: '#86efac',
        diseases: [],
      };
    }

    let highestRisk = 'Low';
    let highestRank = 0;
    const diseaseMap = {};

    stateAlerts.forEach((a) => {
      const sev = a.severity || 'Low';
      const rank = SEVERITY_RANK[sev] || 1;
      if (rank > highestRank) {
        highestRank = rank;
        highestRisk = sev;
      }
      const diseaseName = a.disease || 'Unknown';
      diseaseMap[diseaseName] = (diseaseMap[diseaseName] || 0) + (Number(a.cases) || 0);
    });

    const fill =
      highestRisk === 'High'
        ? '#f87171'
        : highestRisk === 'Moderate'
        ? '#fcd34d'
        : '#86efac';

    const diseases = Object.entries(diseaseMap).map(([disease, cases]) => ({
      disease,
      cases,
    }));

    return { risk: highestRisk, fill, diseases };
  };

  const nationwideAlerts = alerts.filter((a) => normalize(a.location) === 'nationwide');

  const affectedStates = ALL_STATES.reduce((acc, stateName) => {
    const data = getStateData(stateName);
    if (data.diseases.length === 0) return acc;

    const totalStateCases = data.diseases.reduce((sum, d) => sum + d.cases, 0);
    const diseaseLabel = data.diseases.map((d) => d.disease).join(', ');
    const badgeColor =
      data.risk === 'High'
        ? 'bg-red-50 text-red-700 border-red-100'
        : data.risk === 'Moderate'
        ? 'bg-amber-50 text-amber-700 border-amber-100'
        : 'bg-green-50 text-green-700 border-green-100';

    acc.push({
      state: stateName,
      disease: diseaseLabel,
      cases: totalStateCases,
      risk: data.risk,
      badgeColor,
    });
    return acc;
  }, []);

  const diseaseBreakdownMap = {};
  alerts.forEach((a) => {
    const name = a.disease || 'Unknown';
    const count = Number(a.cases) || 0;
    const sev = a.severity || 'Low';
    if (!diseaseBreakdownMap[name]) {
      diseaseBreakdownMap[name] = { name, cases: 0, maxRank: 0, barColor: 'bg-green-500' };
    }
    diseaseBreakdownMap[name].cases += count;
    const rank = SEVERITY_RANK[sev] || 1;
    if (rank > diseaseBreakdownMap[name].maxRank) {
      diseaseBreakdownMap[name].maxRank = rank;
      diseaseBreakdownMap[name].barColor =
        sev === 'High' ? 'bg-red-500' : sev === 'Moderate' ? 'bg-amber-500' : 'bg-green-500';
    }
  });

  const diseaseBreakdown = Object.values(diseaseBreakdownMap).sort((a, b) => b.cases - a.cases);
  const maxDiseaseCases = diseaseBreakdown[0]?.cases || 1;

  const statesWithOutbreaksCount = affectedStates.length;
  const totalActiveCases = alerts.reduce((sum, a) => sum + (Number(a.cases) || 0), 0);
  const distinctDiseasesCount = diseaseBreakdown.length;

  console.log('active alerts', alerts.map(a => [a.location, a.severity, a.status]));
  console.log(
    'risk by state',
    ALL_STATES.reduce((acc, s) => {
      acc[s] = getStateData(s).risk;
      return acc;
    }, {})
  );

  const mapPaths = useMemo(() => {
    if (!geoData?.features) return [];
    const projection = geoIdentity().reflectY(true).fitSize([800, 700], geoData);
    const pathGenerator = geoPath(projection);
    return geoData.features.map((feature, index) => {
      const shapeName = feature?.properties?.shapeName || `State ${index + 1}`;
      const displayName = NORMALIZED_STATE_MAP[normalize(shapeName)] || shapeName;
      return {
        key: feature?.properties?.shapeID || shapeName || index,
        displayName,
        d: pathGenerator(feature) || '',
      };
    });
  }, [geoData]);

  const updateTooltipPosition = (e, stateName) => {
    const container = mapContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;
    const tooltipWidth = 216;
    const tooltipHeight = 140;
    const left = Math.min(Math.max(rawX + 12, 8), Math.max(8, rect.width - tooltipWidth - 8));
    const top = Math.min(Math.max(rawY - 12, 8), Math.max(8, rect.height - tooltipHeight - 8));
    setTooltip({ stateName, left, top });
  };

  const activeTooltipData = tooltip ? getStateData(tooltip.stateName) : null;

  return (
    <DashboardLayout activePath="/surveillance">
      <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* 1. TOP BAR */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Surveillance map</h1>
              <p className="text-gray-500 mt-1">Geographic distribution of disease outbreaks across Nigeria</p>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">
                {currentUser?.email || 'healthworker@example.com'}
              </span>
              <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 font-bold flex items-center justify-center border border-green-200 uppercase shadow-sm">
                {getInitials(currentUser?.email)}
              </div>
            </div>
          </header>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* 2. SUMMARY STATS ROW (3 cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-start relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <span className="text-gray-500 text-sm font-medium mb-1">States with active outbreaks</span>
              <span className="text-3xl font-extrabold text-red-600 relative z-10">
                {loading ? '...' : statesWithOutbreaksCount}
              </span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-start relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <span className="text-gray-500 text-sm font-medium mb-1">Total cases in active alerts</span>
              <span className="text-3xl font-extrabold text-amber-600 relative z-10">
                {loading ? '...' : totalActiveCases}
              </span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-start relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
              <span className="text-gray-500 text-sm font-medium mb-1">Distinct diseases</span>
              <span className="text-3xl font-extrabold text-green-600 relative z-10">
                {loading ? '...' : distinctDiseasesCount}
              </span>
            </div>
          </div>

          {/* 3. TWO COLUMN LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
            
            {/* LEFT COLUMN (60% width) - SVG Map Area */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col flex-1">
                <div className="mb-4">
                  <h2 className="text-lg font-bold text-gray-900">Nigeria — disease activity map</h2>
                  <p className="text-sm text-gray-500 mt-1">Hover or tap a state to view outbreak details</p>
                </div>

                {nationwideAlerts.length > 0 && (
                  <div className="mb-4 bg-amber-50 border border-amber-200 text-amber-900 px-4 py-2.5 rounded-lg text-sm font-medium">
                    Nationwide alert: {nationwideAlerts.map((a) => a.disease).filter(Boolean).join(', ')}
                  </div>
                )}

                <div
                  ref={mapContainerRef}
                  onClick={(e) => {
                    if (e.target === e.currentTarget || e.target.tagName === 'svg') {
                      setTooltip(null);
                      setHoveredState(null);
                    }
                  }}
                  className="relative flex-1 bg-gray-50 rounded-xl border border-gray-100 p-4 flex items-center justify-center min-h-[360px]"
                >
                  {geoLoading || loading ? (
                    <div className="w-full h-[360px] rounded-lg bg-gray-200 animate-pulse flex items-center justify-center">
                      <span className="text-sm text-gray-500 font-medium">Loading map...</span>
                    </div>
                  ) : geoError ? (
                    <div className="text-center text-red-600 text-sm font-medium py-12">
                      {geoError}
                    </div>
                  ) : (
                    <svg viewBox="0 0 800 700" className="w-full h-auto">
                      {mapPaths.map((statePath) => {
                        const data = getStateData(statePath.displayName);
                        const isHovered = hoveredState === statePath.displayName;
                        return (
                          <path
                            key={statePath.key}
                            d={statePath.d}
                            fill={data.fill}
                            stroke={isHovered ? '#1f2937' : '#ffffff'}
                            strokeWidth={isHovered ? 2 : 1}
                            className="cursor-pointer transition-colors duration-150"
                            onMouseEnter={(e) => {
                              setHoveredState(statePath.displayName);
                              updateTooltipPosition(e, statePath.displayName);
                            }}
                            onMouseMove={(e) => {
                              updateTooltipPosition(e, statePath.displayName);
                            }}
                            onMouseLeave={() => {
                              setHoveredState(null);
                              setTooltip(null);
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (tooltip?.stateName === statePath.displayName) {
                                setTooltip(null);
                                setHoveredState(null);
                              } else {
                                setHoveredState(statePath.displayName);
                                updateTooltipPosition(e, statePath.displayName);
                              }
                            }}
                          />
                        );
                      })}
                    </svg>
                  )}

                  {/* Tooltip */}
                  {tooltip && activeTooltipData && (
                    <div
                      style={{ left: `${tooltip.left}px`, top: `${tooltip.top}px` }}
                      className="absolute z-50 w-52 bg-gray-900 text-white text-sm rounded-lg p-3 shadow-xl pointer-events-none"
                    >
                      <div className="font-bold border-b border-gray-700 pb-1.5 mb-1.5 text-base">
                        {tooltip.stateName}
                      </div>
                      <div className="text-gray-300 mb-1">
                        Risk level:{' '}
                        <span
                          className={
                            activeTooltipData.risk === 'High'
                              ? 'text-red-400 font-semibold'
                              : activeTooltipData.risk === 'Moderate'
                              ? 'text-amber-400 font-semibold'
                              : 'text-green-400 font-semibold'
                          }
                        >
                          {activeTooltipData.risk}
                        </span>
                      </div>
                      {activeTooltipData.diseases.length > 0 ? (
                        <div className="bg-gray-800 rounded p-2 mt-2 space-y-1.5">
                          {activeTooltipData.diseases.map((d) => (
                            <div key={d.disease} className="flex items-center justify-between text-xs">
                              <span className="text-white font-medium">{d.disease}</span>
                              <span className="text-gray-300">{d.cases} cases</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="mt-1 text-green-400 font-medium text-xs uppercase tracking-wider">
                          No active outbreak
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center justify-center gap-6 pt-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: '#f87171' }}></div>
                    <span className="text-gray-700 font-medium">High risk</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: '#fcd34d' }}></div>
                    <span className="text-gray-700 font-medium">Moderate risk</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: '#86efac' }}></div>
                    <span className="text-gray-700 font-medium">Low risk / No outbreak</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-400 mt-2 text-right">
                Boundaries:{' '}
                <a
                  href="https://www.geoboundaries.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-gray-600"
                >
                  geoBoundaries
                </a>{' '}
                (CC BY 4.0)
              </p>
            </div>

            {/* RIGHT COLUMN (40% width) - Affected States List */}
            <div className="lg:col-span-4 bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col h-[600px]">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center justify-between">
                Affected states
                <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {loading ? '...' : `${affectedStates.length} active`}
                </span>
              </h2>
              
              <div className="space-y-3 overflow-y-auto pr-2 flex-1">
                {loading ? (
                  <p className="text-sm text-gray-500 text-center py-8">Loading...</p>
                ) : affectedStates.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-8">No active outbreaks</p>
                ) : (
                  affectedStates.map((item) => (
                    <div 
                      key={item.state} 
                      className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-between hover:bg-gray-100 transition-colors cursor-default"
                    >
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-gray-900">{item.state}</h4>
                          <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                          <span className="text-gray-600 font-medium text-sm">{item.disease}</span>
                        </div>
                        <span className="text-gray-500 text-sm font-medium">{item.cases} cases reported</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${item.badgeColor}`}>
                        {item.risk}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* 4. DISEASE BREAKDOWN CARD */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 w-full mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Cases by disease</h2>
            {loading ? (
              <p className="text-sm text-gray-500 text-center py-4">Loading...</p>
            ) : diseaseBreakdown.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">No active outbreaks</p>
            ) : (
              <div className="space-y-5">
                {diseaseBreakdown.map((d) => {
                  const percentage = (d.cases / maxDiseaseCases) * 100;
                  return (
                    <div key={d.name} className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-gray-800">{d.name}</span>
                        <span className="text-gray-600 font-medium bg-gray-50 px-2 py-0.5 rounded border border-gray-100">{d.cases} cases</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${d.barColor} transition-all duration-1000 ease-out`} 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
    </DashboardLayout>
  );
};

export default Surveillance;
