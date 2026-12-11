import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(
	'pk_test_51RpnLULx5OdzfupgFq4sSU36n4pmc0W4cgwlE7noktlmVJ0P6PEQgF8x9VMUOsA1yEwOYNkJPFfYcmNd593pBpTg00YZOYJnGg',
)

export default stripePromise
