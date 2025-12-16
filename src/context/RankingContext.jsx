import { createContext, useState } from "react";


export const RankingContext = createContext();


export function RankingProvider({ children }) {
const [rankingList, setRankingList] = useState([]);


const addRanking = (nickname, score) => {
setRankingList(prev => [...prev, { nickname, score }]);
};


return (
<RankingContext.Provider value={{ rankingList, addRanking }}>
{children}
</RankingContext.Provider>
);
}