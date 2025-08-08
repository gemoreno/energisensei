import React from 'react';

function Test() {
  console.log('Hello World');
  return (
    <div>
      <h1>Test Page</h1>
      <button onClick={() => alert('Clicked!')}>Click me</button>
      <p>This is a test page</p>
    </div>
  );
}

export default Test;
