import styled from "styled-components";
import { colors } from "../../assets/colors";

const Button = styled.button`
  background: ${colors.glassBg};
  border: 1px solid ${colors.border};
  color: ${colors.text};
  padding: 1rem 2rem;
  border-radius: 50px;
  backdrop-filter: blur(10px);
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s ease;
  &:hover {
    background: ${colors.primary};
    transform: scale(1.05);
  }
`;

export default function GlassButton({ label, onClick }) {
  return <Button onClick={onClick}>{label}</Button>;
}