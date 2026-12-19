import styled from 'styled-components'

export const ProductImage = styled.img`
	height: 80px;
	border-radius: 16px;
`
export const ButtonGroup = styled.div`
	display: flex;
	align-items: center;
	gap: 12px;

	button {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 32px;
		width: 32px;
		color: ${(props) => props.theme.white};
		border: none;
		border-radius: 4px;
		background-color: ${(props) => props.theme.secondTitleColor};
		transition: all 0.4s ease-in-out;
		&:hover {
			background-color: #d58907;
		}
	}
`
export const EmptyCart = styled.p`
	font-size: 20px;
	text-align: center;
	font-weight: bold;
`

export const ProductTotalPrice = styled.div`
	font-weight: bold;
`

export const TrashImage = styled.img`
	width: 20px;
	height: 20px;
	cursor: pointer;
`
