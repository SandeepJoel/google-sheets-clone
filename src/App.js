import './App.css';
import { useState } from 'react';

const ROW = 10;
const COL = 10;

function BorderText({ isBorderRow, isBorderCol, rowIndex, columnIndex }) {
  let content;

  if (isBorderRow) {
    content = String.fromCharCode(64 + columnIndex);
  }
  if (isBorderCol) {
    content = rowIndex;
  }
  if (isBorderRow && isBorderCol) {
    content = '';
  }
  return `${content}`;
}

function cellValue({ data, rowIndex, columnIndex }) {
  let valueObj = data?.find(
    (entry) => entry?.rowIndex === rowIndex && entry?.columnIndex === columnIndex
  );
  return valueObj !== undefined ? valueObj.value : '';
}

function Cell(props) {
  let { rowIndex, columnIndex, setData, data } = props;
  let isBorderRow = rowIndex === 0 ? true : false;
  let isBorderCol = columnIndex === 0 ? true : false;
  let isBorder = isBorderRow || isBorderCol;

  let transform = (prev, newValue, rowIndex, columnIndex) => {
    if (prev.length === 0) {
      return prev.concat({
        rowIndex,
        columnIndex,
        value: newValue
      });
    }
    return prev.map((entry) => {
      if (entry.rowIndex === rowIndex && entry.columnIndex === columnIndex) {
        return {
          rowIndex,
          columnIndex,
          value: newValue
        };
      }
      return {
        ...entry
      };
    });
  };

  let handleKeyDown = (event) => {
    if (event.keyCode === 13 || event.metaKey) {
      console.log('enter pressed! ');
      return;
    }
    let rowIndex = parseInt(event.target.dataset.rowIndex);
    let columnIndex = parseInt(event.target.dataset.columnIndex);

    if (event.keyCode === 8) {
      return setData((prev) => {
        return transform(prev, '', rowIndex, columnIndex);
      });
    }

    setData((prev) => {
      let prevValue = cellValue({
        data: prev,
        rowIndex,
        columnIndex
      });
      let newValue = prevValue + event.key;
      return transform(prev, newValue, rowIndex, columnIndex);
    });
  };
  if (isBorder) {
    return (
      <div className="cell border-cell">
        <BorderText isBorderRow={isBorderRow} isBorderCol={isBorderCol} {...props} />
      </div>
    );
  }
  let displayValue = cellValue({ data, rowIndex, columnIndex });
  return (
    <div
      className="cell"
      suppressContentEditableWarning={true} //
      contentEditable="true"
      onKeyDown={handleKeyDown}
      data-row-index={rowIndex}
      data-column-index={columnIndex}
    >
      {displayValue}
    </div>
  );
}

function Row(props) {
  let cells = [];
  for (let i = 0; i <= props.columnCount; i++) {
    cells.push(<Cell key={i} columnIndex={i} {...props} />);
  }
  return <div className="row">{cells}</div>;
}

function App() {
  let [rowCount, setRowCount] = useState(ROW);
  let [columnCount, setColCount] = useState(COL);
  let [data, setData] = useState([]);

  let rows = [];

  let rowIncrease = () => setRowCount((prev) => prev + 1);
  let colIncrease = () => setColCount((prev) => prev + 1);
  for (let i = 0; i <= rowCount; i++) {
    rows.push(<Row key={i} rowIndex={i} columnCount={columnCount} data={data} setData={setData} />);
  }
  return (
    <div className="App">
      {rows}
      <button onClick={rowIncrease}>Add 1 more row </button>
      <button onClick={colIncrease}>Add 1 more col </button>
    </div>
  );
}

export default App;
