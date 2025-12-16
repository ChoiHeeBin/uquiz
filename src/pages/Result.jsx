import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { RankingContext } from "../context/RankingContext";


function Result() {
const { nickname } = useParams();
const { state } = useLocation();
const navigate = useNavigate();
const { rankingList, addRanking } = useContext(RankingContext);


const score = state.score;


useEffect(() => {
addRanking(nickname, score);
}, []);


const sortedRanking = [...rankingList, { nickname, score }].sort(
(a, b) => b.score - a.score
);


return (
<div>
<h1>결과</h1>
<p>{nickname} : {score}점</p>


<h2>랭킹</h2>
{sortedRanking.map((user, idx) => (
<p key={idx}>{idx + 1}위 {user.nickname} ({user.score}점)</p>
))}


<button onClick={() => navigate("/")}>다시하기</button>
</div>
);
}


export default Result;