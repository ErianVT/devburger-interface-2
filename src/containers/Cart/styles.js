import styled from 'styled-components'

import Texture from '../../assets/background-cart.jpg'
import Background from '../../assets/background-home.png'

export const Container = styled.div`
	width: 100%;
	background: url("${Background}");
	background:
		linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)),
		url('${Background}');
	min-height: 100vh;
	background-size: cover;
`
export const Banner = styled.div`
	background: url('${Texture}') no-repeat center;
	background-color: ${(props) => props.theme.mainBlack};
	background-size: cover;
	background-position: center;

	display: flex;
	justify-content: center;
	align-items: center;
	position: relative;

	height: 180px;

	img {
		height: 130px;
	}
`
export const Title = styled.h1`
	font-size: 32px;
	font-weight: 700;
	padding-bottom: 12px;
	color: #68cf00;
	text-align: center;
	position: relative;

	&::after {
		position: absolute;
		left: calc(50% + -28px);

		bottom: 0;
		content: "";
		width: 56px;
		height: 4px;
		background-color: #68cf00;
	}
`
export const Content = styled.div`
	display: grid;
	grid-template-columns: 1fr 30%;
	gap: 40px;
	width: 100%;
	max-width: 1280px;
	padding: 40px;
	margin: 0 auto;
`
