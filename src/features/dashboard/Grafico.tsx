import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { data, percentual } from "../../lib/formato";
import type { serieDoPeriodo } from "./serie";

export default function Grafico({ serie }: { serie: ReturnType<typeof serieDoPeriodo> }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={serie} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid stroke="var(--grade)" vertical={false} />
        <XAxis
          dataKey="data"
          tickFormatter={(d: string) => data(d).slice(0, 5)}
          minTickGap={32}
          stroke="var(--texto-2)"
          fontSize={12}
        />
        <YAxis
          width={56}
          tickFormatter={(v: number) => `${v.toFixed(0)}%`}
          stroke="var(--texto-2)"
          fontSize={12}
        />
        <Tooltip
          contentStyle={{ background: "var(--superficie)", borderColor: "var(--grade)" }}
          labelFormatter={(d) => data(String(d))}
          formatter={(v) => percentual(Number(v))}
        />
        <Legend
          formatter={(nome) => <span style={{ color: "var(--texto)" }}>{nome}</span>}
        />
        <Line
          dataKey="fundo"
          name="Cota do fundo"
          stroke="var(--serie-1)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="cdi"
          name="CDI"
          stroke="var(--serie-2)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
