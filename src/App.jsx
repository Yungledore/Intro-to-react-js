

function App() {
// activity 1: react render HTML
  const activity1 =<p>hello</p>;
  // Activity 2: expressions in   JSx
  const activity2 =<h1>my score is {10*8}</h1>;
  // activity 3: Inserting a large block of HTML
  const activity3 = (
    <div>
      <h1>my Score is {10*8}</h1>
      <p>this is a paragraph in a larger HTML block</p>
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
      </ul>
    </div>
  );

  return (
    <div className="app">
      <h2>Activity 1: react render HTML</h2>
      {activity1}
      <hr />

      <h2>Activity 2: Expressions in JSX</h2>
      {activity2}
      <hr />
      <h2>Activity 3: Inserting a large block of HTML</h2>
      {activity3}
    </div>
  );
}

export default App
