def second_largest(numbers):
  
    if len(numbers) < 2:
        return None
    

    unique_nums = list(set(numbers))
    
    if len(unique_nums) < 2:
        return None
    
    unique_nums.sort(reverse=True)
    return unique_nums[1]

print(second_largest([3, 1, 4, 1, 5, 9, 2, 6]))  
print(second_largest([10, 5, 10, 3]))            
print(second_largest([7]))                       
print(second_largest([5, 5, 5]))                  
print(second_largest([-1, -5, -3, -2]))           
