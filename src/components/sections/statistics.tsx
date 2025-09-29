import { Gamepad2 } from 'lucide-react';

const statsData = [
  {
    label: "Todos los juegos",
    value: "1330",
    progress: 25,
  },
  {
    label: "Total de descargas",
    value: "28.3M",
    progress: 45,
  },
  {
    label: "Todas las Colecciones",
    value: "14",
    progress: 65,
  },
  {
    label: "Usuarios registrados",
    value: "693",
    progress: 85,
  },
];

const StatisticsSection = () => {
  return (
    <section className="my-10 px-5 lg:px-10">
      <div className="relative mx-auto w-full max-w-3xl rounded-xl border-t-2 border-primary bg-secondary p-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-foreground">
            Estadísticas de <span className="text-primary">Gamesfull</span>
          </h2>
          <Gamepad2 className="h-14 w-14 text-primary" aria-hidden="true" />
        </div>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {statsData.map((stat, index) => (
            <div key={index} className="w-full">
              <label className="text-sm text-foreground">{stat.label}</label>
              <span className="block text-3xl font-bold text-primary">{stat.value}</span>
              <div className="mt-4 h-2.5 w-full rounded-full bg-border">
                <div
                  className="h-2.5 rounded-full bg-primary"
                  style={{ width: `${stat.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;