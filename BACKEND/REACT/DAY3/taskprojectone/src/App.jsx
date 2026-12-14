
import React from 'react'
import Card from './components/Card'
import ActionButton from './components/ActionButton'

const App = () => {
  return (
    <div className="p-5">

      <Card title="Student Details">
        <p>Name: bhuvanesh</p>
        <p>Course: Full Stack Development</p>
      </Card>

      <br />

      <Card title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Card>

      <br />

      <ActionButton variant="primary">
        Save
      </ActionButton>

      {' '}

      <ActionButton variant="danger">
        Delete
      </ActionButton>

    </div>
  )
}

export default App
