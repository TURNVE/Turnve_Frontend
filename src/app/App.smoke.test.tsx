import { render, screen } from "@testing-library/react"
import App from "./App"

test("app loads without crashing", () => {
  render(<App />)
  expect(screen.getByText(/simulation/i)).toBeInTheDocument()
})