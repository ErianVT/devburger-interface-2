import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import '../styles.css'

import { toast } from 'react-toastify'

import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js'

import { useCart } from '../../../hooks/CartContext'
import { api } from '../../../services/api'

export function CheckoutForm() {
	const { cartProducts, clearCart } = useCart()

	const navigate = useNavigate()

	const stripe = useStripe()
	const elements = useElements()

	const {
		state: { dpmCheckerLink },
	} = useLocation()

	const [message, setMessage] = useState(null)
	const [isLoading, setIsLoading] = useState(false)

	const handleSubmit = async (e) => {
		e.preventDefault()

		if (!stripe || !elements) {
			console.error('Stripe ou Elements com falha, tente novamente!!')
			return
		}

		setIsLoading(true)

		try {
			const { error: submitError } = await elements.submit()
			if (submitError) {
				setMessage(submitError.message)
				return
			}

			// // Create the PaymentIntent only after the customer submits payment details.
			// const response = await fetch('/create-payment-intent', { method: 'POST' })
			// if (!response.ok) throw new Error('Erro no pagamento, tente novamente')
			// const { clientSecret } = await response.json()

			const { error, paymentIntent } = await stripe.confirmPayment({
				elements,
				// clientSecret,
				redirect: 'if_required',
			})

			if (error) {
				setMessage(error.message)
				toast.error(error.message)
			} else if (paymentIntent && paymentIntent.status === 'succeeded') {
				try {
					const products = cartProducts.map((product) => {
						return {
							id: product.id,
							quantity: product.quantity,
							price: product.price,
						}
					})

					const { status } = await api.post(
						'/orders',
						{ products },
						{
							validateStatus: () => true,
						},
					)
					if (status === 201 || status === 200) {
						setTimeout(() => {
							navigate(
								`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`,
							)
						}, 3000)
						toast.success('Pedido realizado com sucesso!!')
						clearCart()
					} else if (status === 409) {
						toast.error('Falha ao realizar o seu pedido')
					} else {
						throw new Error()
					}
				} catch (error) {
					toast.error('Ops, algo deu errado!😕, Tente novamente')
				}
			} else {
				navigate(
					`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`,
				)
			}
		} catch (error) {
			setMessage(error.message)
		} finally {
			setIsLoading(false)
		}
	}

	const paymentElementOptions = {
		layout: 'accordion',
	}

	return (
		<div className="container">
			<form id="payment-form" onSubmit={handleSubmit}>
				<PaymentElement id="payment-element" options={paymentElementOptions} />
				<button
					type="submit"
					disabled={isLoading || !stripe || !elements}
					id="submit"
					className="button"
				>
					<span id="button-text">
						{isLoading ? (
							<div className="spinner" id="spinner"></div>
						) : (
							'Pagar Agora'
						)}
					</span>
				</button>
				{/* Show any error or success messages */}
				{message && <div id="payment-message">{message}</div>}
			</form>
		</div>
	)
}
