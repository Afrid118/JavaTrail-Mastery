import java.util.*;
public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt();
    long sum = 0;
    int i = 0;
    if (n > 0) {
      do {
        int x = sc.nextInt();
        sum += x;
        i++;
      } while (i < n);
    }
    System.out.println(sum);
  }
}