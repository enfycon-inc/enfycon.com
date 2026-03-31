export default function GccV2AdvantageTable({ headers, rows }) {
  return (
    <div className="gcc-v2-advantage__table-wrap wow fadeInUp" data-wow-delay="0.2s">
      <table>
        <thead>
          <tr>
            <th>{headers.feature}</th>
            <th>{headers.advantage}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature}>
              <td>{row.feature}</td>
              <td>{row.advantage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
