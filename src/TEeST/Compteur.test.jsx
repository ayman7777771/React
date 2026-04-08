import { render, screen} from "@testing-library/react";
import Compteur from "./Compteur";

describe("<Compteur />", () => {
  test("initilStte 0", () => {
    render(<Compteur />);
    expect(screen.getByTestId("count").textContent).toBe("0");
  });
});