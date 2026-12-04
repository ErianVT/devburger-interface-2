import { useNavigate, useResolvedPath } from 'react-router-dom'

import { ShoppingCartIcon, UserCircleIcon } from '@phosphor-icons/react'

import { useUser } from '../../hooks/UserContext'
import {
	Container,
	Content,
	HeaderLink,
	LinkContainer,
	Logout,
	Navigation,
	Options,
	Profile,
} from './styles'

export function Header() {
	const navigate = useNavigate()
	const { logout, userInfo } = useUser()

	const { pathname } = useResolvedPath()

	function logoutUser() {
		logout()
		navigate('/login')
	}

	return (
		<Container>
			<Content>
				<Navigation>
					<div>
						<HeaderLink to="/" $isActive={pathname === '/'}>
							Home
						</HeaderLink>
						<hr></hr>
						<HeaderLink to="/cardapio" $isActive={pathname === '/cardapio'}>
							Cardápio
						</HeaderLink>
					</div>
				</Navigation>
				<Options>
					<Profile>
						<UserCircleIcon color="#fff" size={30} />
						<div>
							<p>
								Olá, <span>{userInfo.name}</span>
							</p>
							<Logout onClick={logoutUser}>Sair</Logout>
						</div>
					</Profile>
					<LinkContainer>
						<ShoppingCartIcon color="#fff" size={30} />
						<HeaderLink to={'/carrinho'}>Carrinho</HeaderLink>
					</LinkContainer>
				</Options>
			</Content>
		</Container>
	)
}

// parei na aula 37
