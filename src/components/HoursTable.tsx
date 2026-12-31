import { clinic, weekdays } from "@/data/clinic";

export function HoursTable() {
  return (
    <table className="w-full max-w-sm text-left">
      <caption className="sr-only">Sample clinic hours</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Day</th>
          <th scope="col">Hours</th>
        </tr>
      </thead>
      <tbody>
        {weekdays.map(({ id, label }) => {
          const hours = clinic.hours[id];
          return (
            <tr key={id}>
              <th scope="row" className="py-1 pr-4 font-medium">
                {label}
              </th>
              <td className="py-1 text-muted tabular-nums">
                {hours ? `${hours.open} to ${hours.close}` : "Closed"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
