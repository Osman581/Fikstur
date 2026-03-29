"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState([]);
  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");
  const [question, setQuestion] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:3000/api/standings", {
        cache: "no-store",
      });

      const json = await res.json();
      setData(json);
    };

    fetchData();
  }, []);

  const teamLogos = {
    Galatasaray: "/logos/galatasaray.png",
    Fenerbahçe: "/logos/fenerbahce.png",
    Trabzonspor: "/logos/trabzonspor.png",
    Göztepe: "/logos/goztepe.png",
    Beşiktaş: "/logos/besiktas.png",
    Başakşehir: "/logos/basaksehir.png",
    Samsunspor: "/logos/samsunspor.png",
    "Gaziantep FK": "/logos/gaziantep.png",
    Kocaelispor: "/logos/kocaelispor.png",
    Alanyaspor: "/logos/alanyaspor.png",
    Gençlerbirliği: "/logos/genclerbirligi.png",
    Konyaspor: "/logos/konyaspor.png",
    Rizespor: "/logos/rizespor.png",
    Antalyaspor: "/logos/antalyaspor.png",
    Eyüpspor: "/logos/eyupspor.png",
    Kasımpaşa: "/logos/kasimpasa.png",
    Kayserispor: "/logos/kayserispor.png",
    Karagümrük: "/logos/karagumruk.png",
  };

  const selectedA = data.find((t) => t.team === teamA);
  const selectedB = data.find((t) => t.team === teamB);

  const pointDiff =
    selectedA &&
    selectedB &&
    selectedA !== selectedB &&
    (selectedA.points >= selectedB.points
      ? selectedA.points - selectedB.points
      : "Lütfen doğru fark işlemi yapınız!");

  const sameTeam =
    selectedA &&
    selectedB &&
    (selectedA === selectedB ? "Lütfen farklı takımları seçiniz!" : false);

  const colorDiff =
    pointDiff === "Lütfen doğru fark işlemi yapınız!"
      ? "text-red-500"
      : pointDiff > 10
        ? "text-red-500"
        : pointDiff <= 10
          ? "text-green-500"
          : "text-red-500";

  const champion = data.find((t) => t.rank === 1);
  const down1 = data.find((t) => t.rank === 16);
  const down2 = data.find((t) => t.rank === 17);
  const down3 = data.find((t) => t.rank === 18);
  const champleague = data.find((t) => t.rank === 1);
  const avrupa = data.find((t) => t.rank === 3);
  const konferans = data.find((t) => t.rank === 4);

  /* ✅ Soru → Cevap Motoru */
  const getAnswer = () => {
    if (!question) return "";

    if (question === "champion") {
      return champion?.team;
    }

    if (question === "down") {
      return `${down1?.team}, ${down2?.team}, ${down3?.team}`;
    }

    if (question === "champleague") {
      return champion?.team;
    }

    if (question === "avrupa") {
      return avrupa?.team;
    }

    if (question === "konferans") {
      return konferans?.team;
    }

    return "";
  };

  const answer = getAnswer();

  return (
    <div className="mt-5 ml-5 mr-5 w-[1900px]">
      <h1 className="font-extrabold text-xl mb-4">Puan Durumu</h1>

      <div className="grid grid-cols-10 font-bold border-b pb-2 text-sm w-[1900px] text-gray-400">
        <div>Sıra</div>
        <div>Takım</div>
        <div>OM</div>
        <div>G</div>
        <div>B</div>
        <div>M</div>
        <div>AG</div>
        <div>YG</div>
        <div>A</div>
        <div>Puan</div>
      </div>

      {data.map((team) => {
        let barColor = "bg-transparent";

        if (team.rank === 1) barColor = "bg-blue-500";
        else if (team.rank === 3) barColor = "bg-orange-500";
        else if (team.rank === 4) barColor = "bg-green-500";
        else if (team.rank >= data.length - 2) barColor = "bg-red-500";

        return (
          <div
            key={team.rank}
            className="relative grid grid-cols-10 py-2 border-b text-sm w-[1900px] text-gray-400"
          >
            <div className={`absolute left-0 top-0 h-full w-1 ${barColor}`} />

            <div className="ml-3">{team.rank}</div>

            <div className="font-medium flex items-center gap-2">
              <img
                src={teamLogos[team.team]}
                alt={team.team}
                className="w-5 h-5 object-contain"
              />
              {team.team}
            </div>

            <div>{team.played}</div>
            <div>{team.win}</div>
            <div>{team.draw}</div>
            <div>{team.loss}</div>
            <div>{team.goalsFor}</div>
            <div>{team.goalsAgainst}</div>
            <div>{team.goalDiff}</div>
            <div className="font-bold">{team.points}</div>
          </div>
        );
      })}

      <h1 className="font-semibold text-lg mb-2 mt-5">Puan Farkı Hesaplama</h1>

      <div className="flex">
        <p>1.Takım</p>
        <p className="ml-23.5">2.Takım</p>
      </div>

      <div className="flex">
        <div className="flex gap-3 mb-4">
          <select
            className="border rounded p-2 bg-black text-white"
            value={teamA}
            onChange={(e) => setTeamA(e.target.value)}
          >
            <option value=""></option>
            {data.map((team) => (
              <option key={team.rank} value={team.team}>
                {team.team}
              </option>
            ))}
          </select>

          <select
            className="border rounded p-2 bg-black text-white"
            value={teamB}
            onChange={(e) => setTeamB(e.target.value)}
          >
            <option value=""></option>
            {data.map((team) => (
              <option key={team.rank} value={team.team}>
                {team.team}
              </option>
            ))}
          </select>
        </div>

        {pointDiff !== undefined && pointDiff !== false && !sameTeam ? (
          <div className="ml-5 mt-1.5">
            <span className={`${colorDiff} font-bold`}>
              Puan farkı: {pointDiff}
            </span>
          </div>
        ) : (
          false
        )}

        {sameTeam ? (
          <div className="ml-5 mt-1.5">
            <span className="text-red-500 font-bold">{sameTeam}</span>
          </div>
        ) : (
          false
        )}

        <div className="flex absolute ml-180">
          <div className="font-semibold text-lg -mt-8">Anlık Durum Sorgulama</div>
          <div>
            <select
              className="border rounded p-2 bg-black text-white -ml-52"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            >
              <option value=""></option>
              <option value="champion">Muhtemel Şampiyon</option>
              <option value="down">Küme Düşecek Takımlar</option>
              <option value="champleague">Şampiyonlar Ligine Gidecek Takım</option>
              <option value="avrupa">Avrupa Ligi Eleme Turu Katılımcısı</option>
              <option value="konferans">Avrupa Konferans Ligi Eleme Turu Katılımcısı</option>

            </select>
          </div>
          {answer && (
            <div className="ml-3 mt-1.5 font-extrabold text-green-500">
              Cevap: {answer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
