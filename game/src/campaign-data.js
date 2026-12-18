// 384 levels = 48 dawn markets x 8 tides; 1,152 medals; 20 stall kinds.
export const MARKETS=48, TIDES=8, LEVELS=MARKETS*TIDES, MEDALS=LEVELS*3;
export const STALL_KINDS=["cod","mackerel","oyster","crab","shrimp","herring","squid","mussel","plaice","eel","lobster","clam","sprat","hake","perch","trout","bream","whelk","scallop","anchovy"];
export function levelSpec(i){const m=Math.floor(i/TIDES),t=i%TIDES;return{level:i+1,market:m+1,tide:t+1,
 wardens:3+(i%2), // 3-4 named wardens, cover shows all four
 coneLen:230+((m*37+t*53)%90),turnBase:1.7+((m+t)%5)*0.3,
 hosePeriod:5.2-((m%4)*0.3),waryPeak:Math.min(76,52+((m*7+t*11)%25)),
 stallKind:STALL_KINDS[i%20],seed:(m+1)*1009+(t+1)*9173};}
export const ALL_LEVELS=Array.from({length:LEVELS},(_,i)=>levelSpec(i));
