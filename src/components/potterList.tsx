import styled from "styled-components";
import type {Potter} from "../types/potter.ts";

const AllPotterDiv = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: white;`

const SinglePotterDiv = styled.div`
    justify-content: center;
    background-color: black;
    border: 2px solid greenyellow;
    margin-bottom: 70px;
    border-radius: 20px;
    font-size: 10px;
    width: 60%;
    height: auto;
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px; /*code source = https://getcssscan.com/css-box-shadow-examples */`

const Header1 = styled.h1`
    text-shadow: 2px 2px 3px greenyellow; /*code source = https://www.w3schools.com/css/css3_shadows.asp */
    color: greenyellow;
    font-family: "Courier New";
`
const PotterImage = styled.img`
    width: 50%;
    margin: 0 auto;
    height: auto;
`
const Header2 = styled.h2`
    color: white;
    font-family: "Helvetica Neue";
    font-size:  calc(2px + 1vw);
    font-weight: bold;
`

const Paragraph = styled.p`
    color: palegreen;
    font-family: "Helvetica Neue";
    font-size:  calc(2px + 1.2vw);
    font-weight: normal;
`

export default function PotterList(props: {data:Potter[] } ) {
    console.log("My Data:", props.data);
    return (
        <AllPotterDiv>
            {
                props.data.map((char: Potter) =>
                    <SinglePotterDiv key={char.index}>
                        <Header1>{char.fullName}</Header1>
                        <PotterImage src={char.image} alt={`image of ${char.fullName}`} />
                        <Header2>Nickname:</Header2><Paragraph>{char.nickname}</Paragraph>
                        <Header2>Hogwarts House: </Header2><Paragraph>{char.hogwartsHouse}</Paragraph>
                        <Header2>Birthdate:</Header2> <Paragraph>{char.birthdate}</Paragraph>
                        <Header2>Interpreted by:</Header2> <Paragraph>{char.interpretedBy}</Paragraph>
                    </SinglePotterDiv>
                )
            }
        </AllPotterDiv>
    );
}
