export default function BMIHistory({
  history,
  onDelete,
}) {

  if (!history || history.length === 0) {

    return (

      <div className="empty-history">

        <h3>No BMI History</h3>

        <p>Your BMI records will appear here.</p>

      </div>

    );

  }

  return (

    <div className="history-card">

      <h2>📈 BMI History</h2>

      <table className="table">

        <thead>

          <tr>

            <th>Date</th>

            <th>Height</th>

            <th>Weight</th>

            <th>BMI</th>

            <th></th>

          </tr>

        </thead>

        <tbody>

          {history.map((item) => (

            <tr key={item.id}>

              <td>{item.createdAt || item.date}</td>

              <td>{item.height} cm</td>

              <td>{item.weight} kg</td>

              <td>{Number(item.bmi).toFixed(1)}</td>

              <td>

                <button
                  className="delete-btn"
                  onClick={() => onDelete(item.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}