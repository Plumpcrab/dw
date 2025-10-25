import { useState } from "react";
import { RefreshCw, Trophy, Flag, TrendingUp } from "lucide-react";
import { Button } from "./components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "./components/ui/avatar";
import { Badge } from "./components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface RaceResult {
  race: string;
  points: number;
}

interface Driver {
  id: number;
  position: number;
  name: string;
  team: string;
  points: number;
  country: string;
  countryFlag: string;
  photo: string;
  nationality: string;
  recentRaces: RaceResult[];
}

const mockDrivers: Driver[] = [
  {
    id: 1,
    position: 1,
    name: "막스 페르스타펜",
    team: "레드불 레이싱",
    points: 575,
    country: "네덜란드",
    countryFlag: "🇳🇱",
    photo: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop",
    nationality: "네덜란드",
    recentRaces: [
      { race: "아부다비", points: 26 },
      { race: "카타르", points: 25 },
      { race: "라스베이거스", points: 18 },
      { race: "브라질", points: 26 },
      { race: "멕시코", points: 15 },
    ]
  },
  {
    id: 2,
    position: 2,
    name: "루이스 해밀턴",
    team: "메르세데스",
    points: 494,
    country: "영국",
    countryFlag: "🇬🇧",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    nationality: "영국",
    recentRaces: [
      { race: "아부다비", points: 18 },
      { race: "카타르", points: 18 },
      { race: "라스베이거스", points: 25 },
      { race: "브라질", points: 15 },
      { race: "멕시코", points: 18 },
    ]
  },
  {
    id: 3,
    position: 3,
    name: "샤를 르클레르",
    team: "페라리",
    points: 456,
    country: "모나코",
    countryFlag: "🇲🇨",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    nationality: "모나코",
    recentRaces: [
      { race: "아부다비", points: 15 },
      { race: "카타르", points: 15 },
      { race: "라스베이거스", points: 15 },
      { race: "브라질", points: 18 },
      { race: "멕시코", points: 25 },
    ]
  },
  {
    id: 4,
    position: 4,
    name: "카를로스 사인즈",
    team: "페라리",
    points: 432,
    country: "스페인",
    countryFlag: "🇪🇸",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    nationality: "스페인",
    recentRaces: [
      { race: "아부다비", points: 12 },
      { race: "카타르", points: 12 },
      { race: "라스베이거스", points: 12 },
      { race: "브라질", points: 12 },
      { race: "멕시코", points: 18 },
    ]
  },
  {
    id: 5,
    position: 5,
    name: "란도 노리스",
    team: "맥라렌",
    points: 410,
    country: "영국",
    countryFlag: "🇬🇧",
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop",
    nationality: "영국",
    recentRaces: [
      { race: "아부다비", points: 10 },
      { race: "카타르", points: 10 },
      { race: "라스베이거스", points: 10 },
      { race: "브라질", points: 10 },
      { race: "멕시코", points: 12 },
    ]
  },
  {
    id: 6,
    position: 6,
    name: "조지 러셀",
    team: "메르세데스",
    points: 387,
    country: "영국",
    countryFlag: "🇬🇧",
    photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop",
    nationality: "영국",
    recentRaces: [
      { race: "아부다비", points: 8 },
      { race: "카타르", points: 8 },
      { race: "라스베이거스", points: 8 },
      { race: "브라질", points: 8 },
      { race: "멕시코", points: 10 },
    ]
  },
  {
    id: 7,
    position: 7,
    name: "세르히오 페레즈",
    team: "레드불 레이싱",
    points: 285,
    country: "멕시코",
    countryFlag: "🇲🇽",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    nationality: "멕시코",
    recentRaces: [
      { race: "아부다비", points: 6 },
      { race: "카타르", points: 6 },
      { race: "라스베이거스", points: 6 },
      { race: "브라질", points: 6 },
      { race: "멕시코", points: 26 },
    ]
  },
  {
    id: 8,
    position: 8,
    name: "페르난도 알론소",
    team: "아스톤 마틴",
    points: 234,
    country: "스페인",
    countryFlag: "🇪🇸",
    photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=400&h=400&fit=crop",
    nationality: "스페인",
    recentRaces: [
      { race: "아부다비", points: 4 },
      { race: "카타르", points: 4 },
      { race: "라스베이거스", points: 4 },
      { race: "브라질", points: 4 },
      { race: "멕시코", points: 8 },
    ]
  },
];

export default function App() {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const getPositionColor = (position: number) => {
    if (position === 1) return "bg-yellow-500/20 border-yellow-500/50";
    if (position === 2) return "bg-slate-400/20 border-slate-400/50";
    if (position === 3) return "bg-amber-600/20 border-amber-600/50";
    return "bg-zinc-800/50 border-zinc-700/50";
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="flex items-center gap-3">
                🏁 F1 실시간 리더보드
              </h1>
              <p className="text-zinc-400 mt-2">
                현재 순위를 기준으로 실시간 업데이트
              </p>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={handleRefresh}
              className="border-[#e10600] text-[#e10600] hover:bg-[#e10600] hover:text-white transition-all"
            >
              <RefreshCw className={`h-5 w-5 ${isRefreshing ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="bg-zinc-900/50 rounded-lg border border-zinc-800 overflow-hidden shadow-2xl">
          {/* Table Header */}
          <div className="grid grid-cols-[60px_1fr_100px] md:grid-cols-[60px_80px_1fr_200px_100px_60px] gap-4 px-4 py-3 bg-zinc-950/80 border-b border-zinc-800">
            <div className="text-zinc-400">순위</div>
            <div className="hidden md:block text-zinc-400"></div>
            <div className="text-zinc-400">드라이버</div>
            <div className="hidden md:block text-zinc-400">팀</div>
            <div className="text-zinc-400 text-right">포인트</div>
            <div className="hidden md:block text-zinc-400"></div>
          </div>

          {/* Driver Rows */}
          <div className="divide-y divide-zinc-800">
            {mockDrivers.map((driver) => (
              <div
                key={driver.id}
                onClick={() => setSelectedDriver(driver)}
                className="grid grid-cols-[60px_1fr_100px] md:grid-cols-[60px_80px_1fr_200px_100px_60px] gap-4 px-4 py-4 cursor-pointer transition-all hover:bg-[#e10600]/10 hover:border-l-4 hover:border-l-[#e10600] group"
              >
                {/* Position */}
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center ${getPositionColor(driver.position)}`}>
                    {driver.position === 1 && <Trophy className="w-5 h-5 text-yellow-500" />}
                    {driver.position !== 1 && <span>{driver.position}</span>}
                  </div>
                </div>

                {/* Avatar - Hidden on mobile */}
                <div className="hidden md:flex items-center">
                  <Avatar className="h-14 w-14 border-2 border-zinc-700 group-hover:border-[#e10600] transition-colors">
                    <AvatarImage src={driver.photo} alt={driver.name} />
                    <AvatarFallback>{driver.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                </div>

                {/* Driver Name */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-2">
                    <span className="md:hidden">{driver.countryFlag}</span>
                    <span>{driver.name}</span>
                  </div>
                  <span className="text-zinc-400 md:hidden">{driver.team}</span>
                </div>

                {/* Team - Hidden on mobile */}
                <div className="hidden md:flex items-center text-zinc-400">
                  {driver.team}
                </div>

                {/* Points */}
                <div className="flex items-center justify-end">
                  <Badge variant="outline" className="border-[#e10600] text-[#e10600]">
                    {driver.points}
                  </Badge>
                </div>

                {/* Country Flag - Hidden on mobile */}
                <div className="hidden md:flex items-center justify-center">
                  <span className="text-2xl">{driver.countryFlag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-zinc-500 border-t border-zinc-900 mt-12">
        <p>공식 F1 API에서 데이터 업데이트됨</p>
      </footer>

      {/* Driver Details Sheet */}
      <Sheet open={!!selectedDriver} onOpenChange={(open) => !open && setSelectedDriver(null)}>
        <SheetContent side="right" className="w-full sm:max-w-xl bg-zinc-950 border-zinc-800 overflow-y-auto">
          {selectedDriver && (
            <>
              <SheetHeader>
                <SheetTitle className="text-white">드라이버 상세 정보</SheetTitle>
                <SheetDescription className="text-zinc-400">
                  드라이버의 최근 성적과 팀 정보를 확인하세요.
                </SheetDescription>
              </SheetHeader>
              
              <div className="mt-6 space-y-6">
                {/* Driver Photo and Info */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <Avatar className="h-32 w-32 border-4 border-[#e10600]">
                    <AvatarImage src={selectedDriver.photo} alt={selectedDriver.name} />
                    <AvatarFallback>{selectedDriver.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h2 className="text-white mb-2">
                      {selectedDriver.name}
                    </h2>
                    <p className="text-zinc-400">{selectedDriver.team}</p>
                    <p className="text-zinc-500 flex items-center justify-center gap-2 mt-2">
                      <Flag className="w-4 h-4" />
                      {selectedDriver.nationality}
                    </p>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                    <p className="text-zinc-400 mb-1">현재 순위</p>
                    <div className="flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-[#e10600]" />
                      <span className="text-white">{selectedDriver.position}위</span>
                    </div>
                  </div>
                  
                  <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                    <p className="text-zinc-400 mb-1">시즌 포인트</p>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-[#e10600]" />
                      <span className="text-white">{selectedDriver.points}점</span>
                    </div>
                  </div>
                </div>

                {/* Recent Races Chart */}
                <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
                  <h3 className="text-white mb-4">최근 레이스 성적</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={selectedDriver.recentRaces}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                      <XAxis 
                        dataKey="race" 
                        stroke="#71717a"
                        style={{ fontSize: '12px' }}
                      />
                      <YAxis 
                        stroke="#71717a"
                        style={{ fontSize: '12px' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#18181b', 
                          border: '1px solid #3f3f46',
                          borderRadius: '8px',
                          color: '#fff'
                        }}
                      />
                      <Bar dataKey="points" fill="#e10600" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button className="flex-1 bg-[#e10600] hover:bg-[#c10500] text-white">
                    통계 보기
                  </Button>
                  <Button variant="outline" className="flex-1 border-zinc-700 text-white hover:bg-zinc-800">
                    하이라이트 시청
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}