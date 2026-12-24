def total(prices):
    return sum(prices)

def cheapest(prices):
    prices.sort()
    return prices[0]

def average(prices):
    return total(prices) / len(prices)

prices = [4.5, 3.0, 6.0]
s = total(prices)
low = cheapest(prices)
mean = average(prices)
print(prices[0], s, low, mean)
