import styled from "styled-components";
import { colors } from "../../assets/colors";

const Card = styled.div`
width:250px;
height:350px;
  background: ${colors.glassBg};
  border: 1px solid ${colors.border};
  border-radius: 20px;
  padding: 2rem;
  color: ${colors.text};
  backdrop-filter: blur(12px);
  transition: 0.3s ease;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 0 20px ${colors.primary};
  }
`;

export default function GlassCard({ children }) {
  return <Card>{children}</Card>;
}